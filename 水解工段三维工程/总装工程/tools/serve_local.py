from datetime import datetime
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Lock
from uuid import uuid4
import json
import math
import webbrowser

PROJECT = Path(__file__).resolve().parents[1]
ROOT = PROJECT.parent
SCHEME = PROJECT / 'data' / 'schemes'
HISTORY = SCHEME / '维护历史.json'
PORT = 8769
ORIGIN = f'http://127.0.0.1:{PORT}'
LOCK = Lock()

def read(path):
    return json.loads(path.read_text(encoding='utf-8-sig'))

def atomic_write(path, text):
    temp = path.with_suffix(path.suffix + '.tmp')
    temp.write_text(text, encoding='utf-8')
    temp.replace(path)

def encode(data):
    return json.dumps(data, ensure_ascii=False, indent=2)

def log_entry(action, scheme, changes, restored=None):
    return {'id': uuid4().hex, 'time': datetime.now().astimezone().isoformat(timespec='seconds'),
            'action': action, 'changes': changes, 'restored_from': restored, 'snapshot': scheme}

def load_history():
    if HISTORY.is_file():
        return read(HISTORY)
    return [log_entry('初始基线', read(SCHEME / '方案.json'), [])]

def apply_changes(current, proposed):
    changes = []
    for name, scheme in current.items():
        for group in ('equipment', 'foundations'):
            old, new = scheme[group], proposed[name][group]
            if len(old) != len(new):
                raise ValueError('方案位号不一致')
            for row, edit in zip(old, new):
                pos, angle = edit['position_mm'], edit['rotation_deg']
                if row['id'] != edit['id'] or len(pos) != 3:
                    raise ValueError('位号或坐标无效')
                if not all(type(n) in (int, float) and math.isfinite(n) and abs(n) <= 1e8 for n in [*pos, angle]):
                    raise ValueError('坐标或角度无效')
                before = [*row['position_mm'], row['rotation_deg']]
                after = [*pos, angle]
                if before != after:
                    changes.append(dict(scheme=name, group=group, id=row['id'], before=before, after=after))
                    row.update(position_mm=pos, rotation_deg=angle)
    return changes

def commit(entries, entry):
    data = encode(entry['snapshot'])
    # The journal is authoritative for the maintenance service.
    atomic_write(HISTORY, encode([*entries, entry]))
    atomic_write(SCHEME / '方案.json', data)
    atomic_write(SCHEME / '方案.js', 'window.INSTALLATION_SCHEMES = ' + data + ';\n')

class Handler(SimpleHTTPRequestHandler):
    def answer(self, status, value):
        data = encode(value).encode('utf-8')
        self.send_response(status)
        self.send_header('Content-Type', 'application/json; charset=utf-8')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_GET(self):
        if self.path not in ('/installation-history', '/installation-current.js'):
            return super().do_GET()
        with LOCK:
            entries = load_history()
            if not HISTORY.is_file():
                atomic_write(HISTORY, encode(entries))
            if self.path == '/installation-history':
                return self.answer(200, {'revision': entries[-1]['id'], 'entries': [
                    {k:v for k,v in row.items() if k != 'snapshot'} for row in reversed(entries)
                ]})
            data = ('window.INSTALLATION_SCHEMES = '+encode(entries[-1]['snapshot'])+';\n'
                    +'window.INSTALLATION_REVISION = '+encode(entries[-1]['id'])+';\n').encode('utf-8')
        self.send_response(200)
        self.send_header('Content-Type', 'application/javascript; charset=utf-8')
        self.send_header('Cache-Control', 'no-store')
        self.send_header('Content-Length', str(len(data)))
        self.end_headers()
        self.wfile.write(data)

    def do_POST(self):
        if self.path not in ('/save-installation', '/restore-installation') or self.headers.get('Origin') != ORIGIN:
            return self.answer(403, {'error': '请求来源无效'})
        try:
            length = int(self.headers.get('Content-Length', '0'))
            if not 0 < length <= 2_000_000:
                raise ValueError('请求大小无效')
            payload = json.loads(self.rfile.read(length))
            with LOCK:
                entries = load_history()
                latest = entries[-1]
                if payload.get('revision') != latest['id']:
                    return self.answer(409, {'error': '已有更新，请刷新总装后重试'})
                current = json.loads(encode(latest['snapshot']))
                target = None
                if self.path == '/restore-installation':
                    target = next((e for e in entries if e['id'] == payload.get('id')), None)
                    if target is None:
                        raise ValueError('历史记录不存在')
                changes = apply_changes(current, target['snapshot'] if target else payload['schemes'])
                if not changes:
                    return self.answer(200, {'revision':latest['id'], 'changes':0})
                entry = log_entry('恢复' if target else '保存', current, changes, target['id'] if target else None)
                commit(entries, entry)
                return self.answer(200, {'revision':entry['id'], 'changes':len(changes)})
        except (KeyError, ValueError, TypeError, OSError) as error:
            return self.answer(400, {'error':str(error)})

if __name__ == '__main__':
    with ThreadingHTTPServer(('127.0.0.1', PORT), partial(Handler, directory=str(ROOT))) as server:
        url = ORIGIN + '/' + PROJECT.name + '/index.html' if PROJECT.name != '总装工程' else ORIGIN + '/'
        print(url, flush=True)
        webbrowser.open(url)
        server.serve_forever()
