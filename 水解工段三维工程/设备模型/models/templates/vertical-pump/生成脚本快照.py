from pathlib import Path
import json,math
import numpy as np,trimesh
from skimage.measure import marching_cubes
R=Path(__file__).resolve().parents[1];O=R/'样模预览/泵_20261126';src=O/'立式/历史_泵壳融合前/model_data.js';old=json.JSONDecoder().raw_decode(src.read_text(encoding='utf-8').split('=',1)[1].lstrip())[0];scale=max(v[2] for p in old for v in p['vertices'])/460
remove=('泵壳','直接渐缩接管','水平管口法兰','泵壳弯曲过渡接管','整体底脚','泵壳下承座')
parts=[p for p in old if not p['name'].startswith(remove+('泵盖','连接架下环'))]
def add(n,m):
 m.fix_normals();assert m.is_watertight,n
 for j in range(0,len(m.faces),5000):
  ff=m.faces[j:j+5000];ii=np.unique(ff);lookup=np.full(len(m.vertices),-1);lookup[ii]=np.arange(len(ii));parts.append({'name':n+'_'+str(j),'color':'#28618c','vertices':(m.vertices[ii]*scale).tolist(),'faces':lookup[ff].tolist()})
step=1.5;origin=np.array([-170.,-110.,0.]);X,Y,Z=np.meshgrid(np.arange(-170,172.5,step),np.arange(-110,112.5,step),np.arange(0,190,step),indexing='ij')
# Yellow: rounded disc casing and a constant-diameter horizontal left branch.
def blend(a,b,k):
 h=np.clip(.5+.5*(b-a)/k,0,1);return b*(1-h)+a*h-k*h*(1-h)
rad=np.sqrt(X*X+Y*Y)
# Slightly crowned cylindrical wall, fading out toward both shoulder edges.
wall_bulge=3*np.maximum(0,1-((Z-105)/28.75)**2)**2
qrad=rad-75-wall_bulge;qz=np.abs(Z-105)-12.5
horizontal=np.sqrt(np.maximum(qrad,0)**2+np.maximum(qz,0)**2)+np.minimum(np.maximum(qrad,qz),0)-16.25
# Flange stays centered; neck drifts right in plan toward casing, with zero-slope ends.
left_t=np.clip((X+145)/95,0,1)
left_shift=-44*left_t*left_t*(3-2*left_t)
left=np.maximum(np.sqrt((Y-left_shift)**2+(Z-105)**2)-25,np.maximum(-150-X,X-5))
upper=blend(horizontal,left,10)
# Red: distinct lower spherical chamber, joining underneath disc casing.
bowl=(np.sqrt(((X-4)/64)**2+(Y/50)**2+((Z-71)/58)**2)-1)*47
body=blend(upper,bowl,5)
# Green: thicker branch emerges from low chamber, rises smoothly toward right flange.
right=np.full_like(X,1e4);right_inner=np.full_like(X,1e4)
for t in np.linspace(0,1,48):
 cx=55+95*t;cz=48+57*(t*t*(3-2*t));r=31.5
 d=np.sqrt((X-cx)**2+Y*Y+(Z-cz)**2)
 right=np.minimum(right,d-r);right_inner=np.minimum(right_inner,d-19.5)
right=np.maximum(right,X-150)
# Retire disc protrusion before the rising right branch; a rounded transition
# trims the upper layer rather than leaving two competing external lobes.
# Fill the neck with an ellipsoidal transition; envelope stays within the bowl/branch silhouette.
transition=(np.sqrt(((X-49)/46)**2+(Y/42)**2+((Z-57)/39)**2)-1)*39
joined=blend(body,transition,10)
outer=blend(joined,right,13)
# Continuous level underside through the residual neck; rounded transverse section.
# Limit fill to the small neck, taper its underside upward into the right branch.
fill_center_z=45+np.maximum(X-38,0)*.75
underside_fill=np.maximum(np.abs(X-24)-30,np.sqrt(Y*Y+(Z-fill_center_z)**2)-32)
outer=blend(outer,underside_fill,3)
left_inner=np.maximum(np.sqrt((Y-left_shift)**2+(Z-105)**2)-17.5,np.maximum(-165-X,X-4))
inner=np.minimum(left_inner,right_inner)
field=np.maximum(outer,-inner)
v,f,_,_=marching_cubes(field,.019,spacing=(step,step,step));m=trimesh.Trimesh(v+origin,f,process=True);m.fix_normals();add('圆弧泵壳及连续流道',m)
for side in [-1,1]:
 flange=trimesh.creation.cylinder(62,13,sections=96);hole=trimesh.creation.cylinder(17.5 if side==-1 else 19.5,18,sections=96);cuts=[hole]
 for i in range(8):
  a=2*math.pi*i/8;q=trimesh.creation.cylinder(4.5,18,sections=24);q.apply_translation([49*math.cos(a),49*math.sin(a),0]);cuts.append(q)
 flange=trimesh.boolean.difference([flange,*cuts],engine='manifold');flange.apply_transform(trimesh.transformations.rotation_matrix(math.pi/2,[0,1,0]));flange.apply_translation([side*151,0,105]);add('侧管口法兰',flange)
# Rounded rectangular foot plate with four true through mounting holes.
corners=[]
for x in [-78,78]:
 for y in [-60.5,60.5]:
  c=trimesh.creation.cylinder(12,14,sections=32);c.apply_translation([x,y,7]);corners.append(c)
base=trimesh.util.concatenate(corners).convex_hull
cuts=[]
for x in [-74,74]:
 for y in [-56.5,56.5]:
  c=trimesh.creation.cylinder(4.5,20,sections=32);c.apply_translation([x,y,7]);cuts.append(c)
base=trimesh.boolean.difference([base,*cuts],engine='manifold');add('圆角底板_四安装孔',base)
# Upper cover land, gasket joint and fasteners beneath existing drive frame.
for z,r,height in [(140,58,20),(151,59,5),(155.5,55,2),(160,64,6),(165,57,4)]:
 c=trimesh.creation.cylinder(r,height,sections=128);c.apply_translation([0,0,z]);add('泵盖分层台阶',c)
# Raised bolt bosses around the cover neck, flared roots into disc shoulder.
for i in range(8):
 a=2*math.pi*i/8
 c=trimesh.creation.conical_frustum(radius_top=6,radius_base=10,height=24,sections=32) if hasattr(trimesh.creation,'conical_frustum') else trimesh.creation.cylinder(7,24,sections=48)
 c.apply_translation([53*math.cos(a),53*math.sin(a),144]);add('泵盖周向螺栓座',c)
for i in range(8):
 a=2*math.pi*i/8;c=trimesh.creation.cylinder(4,4,sections=6);c.apply_translation([55*math.cos(a),55*math.sin(a),165]);add('泵盖六角紧固件',c)
# Small raised nameplate face, without invented brand or technical values.
plate=trimesh.creation.box([40,2,17]);plate.apply_translation([0,-60,114]);add('泵壳铭牌底板_无参数',plate)

# Four radial plate supports at cardinal midpoints, curved top follows shell underside.
from scipy.interpolate import RegularGridInterpolator
interp=RegularGridInterpolator((np.arange(-170,172.5,step),np.arange(-110,112.5,step),np.arange(0,190,step)),outer,bounds_error=False,fill_value=1000)
for angle in [0,math.pi/2,math.pi,3*math.pi/2]:
 vertices=[];n=24
 for tangent in [-2.5,2.5]:
  for j in range(n+1):
   radius=12+49*j/n;x=radius*math.cos(angle)-tangent*math.sin(angle);y=radius*math.sin(angle)+tangent*math.cos(angle)
   # Find lower exterior intersection; no intrusion into the internal flow passage.
   zs=np.linspace(15,115,401);vals=interp(np.column_stack([np.full(len(zs),x),np.full(len(zs),y),zs]));inside=np.flatnonzero(vals<=0)
   top=float(zs[inside[0]])+.3 if len(inside) else 15
   # Taper outer end down to base; intersection with shell controls upper boundary.
   top=min(top,15+(61-radius)*2.6)
   vertices.extend([[x,y,14],[x,y,max(14.2,top)]])
 faces=[];off=2*(n+1)
 for j in range(n):
  a=2*j;b=a+2;faces.extend([[a,b,b+1],[a,b+1,a+1],[off+a,off+a+1,off+b+1],[off+a,off+b+1,off+b],[a,off+a,off+b],[a,off+b,b],[a+1,b+1,off+b+1],[a+1,off+b+1,off+a+1]])
 faces.extend([[0,1,off+1],[0,off+1,off],[off-2,2*off-2,2*off-1],[off-2,2*off-1,off-1]])
 plate=trimesh.Trimesh(vertices,faces,process=True);add('正中三角钢板支撑',plate)
(O/'立式/model_data.js').write_text('window.MODEL_PARTS='+json.dumps(parts,separators=(',',':'))+';',encoding='utf-8');print('立式下半部按实物结构更新')


