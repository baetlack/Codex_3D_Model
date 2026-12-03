from pathlib import Path
R=Path(__file__).resolve().parents[1];p=R/'tools/transfer_vertical_disc.py';s=p.read_text(encoding='utf-8-sig')
s=s.replace("field=np.maximum(env['upper'],-env['left_inner'])",'''# Rounded disk from the supplied HTML: central cylinder plus a toroidal rim.
# The disk is 50 units thick, matching the straight pipe OD; pipe is tangent.
X,Y,Z=env['X'],env['Y'],env['Z']
rad=np.sqrt(X*X+Y*Y)
qr=rad-71;qz=np.abs(Z-105)
horizontal=np.sqrt(np.maximum(qr,0)**2+np.maximum(qz,0)**2)+np.minimum(np.maximum(qr,qz),0)-25
root_center=-71
buried_radius=np.sqrt(np.maximum(0,96**2-X**2))-71-1
fade=np.clip((X+45)/40,0,1);fade=fade*fade*(3-2*fade)
root_radius=25+fade*(np.minimum(25,buried_radius)-25)
neck=np.maximum(np.sqrt((Y-root_center)**2+(Z-105)**2)-root_radius,np.maximum(-150-X,X-62))
upper=env['blend'](horizontal,neck,10)
inner=np.maximum(np.sqrt((Y-root_center)**2+(Z-105)**2)-17.5,np.maximum(-165-X,X-63))
field=np.maximum(upper,-inner)''')
s=s.replace("verts=np.array(q['vertices'])/env['scale'];verts=np.column_stack", "verts=np.array(q['vertices'])/env['scale'];verts[:,1]-=71;verts=np.column_stack")
s=s.replace("land.apply_translation([-158,0,105])","land.apply_translation([-158,-71,105])")
s=s.replace("dst=O/'卧式_立式圆盘转置'","dst=O/'卧式_A2偏心上出口'")
s=s.replace("entry=\"('卧式泵 · 立式圆盘及左管转置',O/'卧式_立式圆盘转置/model_data.js'),\"", "entry=\"('卧式泵 · 偏心上出口（新方案）',O/'卧式_A2偏心上出口/model_data.js'),\"")
exec(compile(s,str(p),'exec'),{'__file__':str(p),'__name__':'__main__'})
