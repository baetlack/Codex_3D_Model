from hashlib import sha256
import json
from pathlib import Path
import zipfile

root = Path(__file__).resolve().parents[2]
output = root / '离线发布' / '目录版1'
output.mkdir(parents=True, exist_ok=True)
packages = {
    '桥架模型1.0': '桥架模型/versions/1.0',
    '桥架模型2.0': '桥架模型',
    '设备模型1.0': '设备模型/versions/1.0',
    '设备模型2.0': '设备模型',
    '建筑模型': '建筑模型',
    '总装工程': '总装工程',
}
release = {}
for name, directory in packages.items():
    base = root / directory
    target = output / (name+'.zip')
    with zipfile.ZipFile(target, 'w', zipfile.ZIP_DEFLATED) as archive:
        for file in sorted(base.rglob('*')):
            relative = file.relative_to(base)
            if relative.parts[:2] in (('版本', '1.0'), ('versions', '1.0')) or '__pycache__' in relative.parts or not file.is_file():
                continue
            if relative.as_posix() == 'index.html':
                source = file.read_text(encoding='utf-8-sig').replace('href="版本/1.0/index.html"', 'href="../'+name.replace('2.0','1.0')+'/index.html"')
                if name == '桥架模型2.0':
                    source = source.replace('href="versions/1.0/index.html"', 'href="../桥架模型1.0/index.html"')
                if name == '设备模型2.0':
                    source = source.replace('../versions/1.0/index.html', '../../设备模型1.0/index.html')
                if name == '总装工程':
                    source = source.replace('../桥架模型/', '../桥架模型2.0/').replace('../设备模型/', '../设备模型2.0/')
                    loader = '<script src="viewer/bootstrap.js"></script>'
                    assert loader in source
                    source = source.replace(loader, '<script>window.OFFLINE_RELEASE = true;</script>'+loader)
                archive.writestr(name+'/index.html', source.encode('utf-8'))
            else:
                archive.write(file, name+'/'+relative.as_posix())
    with zipfile.ZipFile(target) as archive:
        assert archive.testzip() is None
        files = set(archive.namelist())
        config = '/data/config/'
        assert name+'/index.html' in files and name+config+'manifest.js' in files
        manifest = json.loads(archive.read(name+config+'子工程.json').decode('utf-8-sig'))
        assert all(name+'/'+v['path'] in files for v in manifest.get('assets', {}).values())
        if manifest.get('bridge'):
            assert name+'/'+manifest['bridge'] in files
        release[target.name] = {'version': manifest.get('version'), 'files':len(files), 'sha256':sha256(target.read_bytes()).hexdigest()}
    print(target, flush=True)
(output/'发布清单.json').write_text(json.dumps(release,ensure_ascii=False,indent=2),encoding='utf-8')
(output/'打开说明.txt').write_text('六个 ZIP 可分别解压。将各子工程解压到同一父目录后，打开总装工程/index.html；保留各解压目录名称，统一与 ZIP 文件同名。总装会识别同级版本。\n总装默认使用发布时的内置模型，模型和安装方案可分别选择。安装维护可预览和导出方案。\n',encoding='utf-8')




