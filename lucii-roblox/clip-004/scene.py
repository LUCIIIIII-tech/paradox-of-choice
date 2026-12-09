# Lucii Roblox clip 004: "Someone Joined". Original 3D scene, smooth rounded shapes.
# Run: blender -b --factory-startup -P scene.py   (env: FRAMES="16,45" SCALE=50 SAMPLES=16)
import math, os, random
import bpy, bmesh
from mathutils import Vector, Quaternion

HERE = os.path.dirname(os.path.abspath(bpy.data.filepath)) if bpy.data.filepath else os.getcwd()
OUTDIR = os.path.join(os.getcwd(), 'frames')
os.makedirs(OUTDIR, exist_ok=True)
FR = os.environ.get('FRAMES', '')
FRAMES = [int(x) for x in FR.split(',')] if FR else list(range(1, 151))
SCALE = int(os.environ.get('SCALE', '100'))
SAMPLES = int(os.environ.get('SAMPLES', '48'))

sc = bpy.context.scene
for o in list(bpy.data.objects):
    bpy.data.objects.remove(o)
col = sc.collection


def link(o):
    col.objects.link(o)
    return o


def mat(name, rgb, rough=.38, emit=None, estr=0.0, spec=.5, metal=0.0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Base Color'].default_value = (*rgb, 1)
    b.inputs['Roughness'].default_value = rough
    b.inputs['Metallic'].default_value = metal
    if 'Specular IOR Level' in b.inputs:
        b.inputs['Specular IOR Level'].default_value = spec
    if emit is not None:
        b.inputs['Emission Color'].default_value = (*emit, 1)
        b.inputs['Emission Strength'].default_value = estr
    return m


def set_emit(m, s):
    b = next(n for n in m.node_tree.nodes if n.type == 'BSDF_PRINCIPLED')
    b.inputs['Emission Strength'].default_value = s


def finish(name, bm, m, loc, parent):
    me = bpy.data.meshes.new(name)
    bm.to_mesh(me)
    bm.free()
    for p in me.polygons:
        p.use_smooth = True
    me.materials.append(m)
    o = link(bpy.data.objects.new(name, me))
    o.location = loc
    if parent:
        o.parent = parent
    return o


def rbox(name, size, r, m, loc=(0, 0, 0), parent=None, n=12):
    """Rounded box with exact corner curvature, so smooth shading stays clean."""
    sx, sy, sz = [s / 2 for s in size]
    r = min(r, sx, sy, sz) * .999
    bm = bmesh.new()
    bmesh.ops.create_cube(bm, size=2)
    bmesh.ops.subdivide_edges(bm, edges=bm.edges[:], cuts=n, use_grid_fill=True)
    half = Vector((sx, sy, sz))
    inner = Vector((sx - r, sy - r, sz - r))
    for v in bm.verts:
        u = [math.copysign(abs(c) ** .55, c) for c in v.co]
        p = Vector((u[0] * half.x, u[1] * half.y, u[2] * half.z))
        q = Vector([max(-inner[i], min(inner[i], p[i])) for i in range(3)])
        d = p - q
        if d.length > 1e-7:
            p = q + d.normalized() * r
        v.co = p
    return finish(name, bm, m, loc, parent)


def ball(name, scale, m, loc=(0, 0, 0), parent=None, seg=40):
    bm = bmesh.new()
    bmesh.ops.create_uvsphere(bm, u_segments=seg, v_segments=seg // 2, radius=1)
    for v in bm.verts:
        v.co = Vector((v.co.x * scale[0], v.co.y * scale[1], v.co.z * scale[2]))
    return finish(name, bm, m, loc, parent)


def tube(name, r, h, m, loc=(0, 0, 0), parent=None, rot=None):
    bm = bmesh.new()
    bmesh.ops.create_cone(bm, cap_ends=True, segments=32, radius1=r, radius2=r, depth=h)
    o = finish(name, bm, m, loc, parent)
    if rot:
        o.rotation_euler = rot
    return o


def empty(name, loc=(0, 0, 0), parent=None):
    e = link(bpy.data.objects.new(name, None))
    e.location = loc
    if parent:
        e.parent = parent
    return e


def star(name, R, m, loc, parent):
    bm = bmesh.new()
    vs = []
    for i in range(10):
        a = math.pi / 2 + i * math.pi / 5
        rr = R if i % 2 == 0 else R * .46
        vs.append(bm.verts.new((rr * math.cos(a), 0, rr * math.sin(a))))
    f = bm.faces.new(vs)
    ex = bmesh.ops.extrude_face_region(bm, geom=[f])
    for v in [g for g in ex['geom'] if isinstance(g, bmesh.types.BMVert)]:
        v.co.y += R * .4
    bmesh.ops.recalc_face_normals(bm, faces=bm.faces[:])
    o = finish(name, bm, m, loc, parent)
    md = o.modifiers.new('b', 'BEVEL')
    md.width, md.segments = R * .1, 3
    return o


# ---------- materials ----------
SKIN = mat('skin', (1.0, .70, .50), .42)
HOOD = mat('hood', (.04, .66, .52), .5)
PANT = mat('pant', (.10, .08, .46), .5)
HAIR = mat('hair', (.34, .08, .78), .3)
SHOE = mat('shoe', (.95, .95, .95), .35)
WHITE = mat('eye', (1, 1, 1), .18)
DARK = mat('pupil', (.012, .008, .02), .12)
GLINT = mat('glint', (1, 1, 1), .3, (1, 1, 1), 6)
MOUTH = mat('mouth', (.28, .03, .09), .4)
BLUSH = mat('blush', (1, .36, .36), .6)
PINK = mat('pink', (1, .12, .32), .3)
GOLD = mat('gold', (1, .62, .08), .28)
SHADOW = mat('shadowman', (.012, .012, .02), .24)
RED_EYE = mat('redeye', (.5, 0, 0), .3, (1, .02, .04), 0)
DECK = mat('deck', (.86, .74, .80), .45)
STRIPE = mat('stripe', (.95, .78, .52), .35)
RAIL = mat('rail', (.42, .32, .62), .3)
RING = mat('ring', (.03, .02, .05), .22)
RINGLOW = mat('ringglow', (.2, 0, .02), .4, (1, .03, .08), 0)
CLOUD = mat('cloud', (1, .86, .84), .75, spec=.2)
HILL = mat('hill', (.36, .62, .52), .6)
LEAF = mat('leaf', (.20, .58, .46), .55)
TRUNK = mat('trunk', (.42, .28, .26), .6)
SUN = mat('sun', (1, .7, .4), .5, (1, .62, .32), 9)


def character(name, s=1.0, shadow=False):
    root = empty(name)
    root.scale = (s, s, s)
    body = HOOD if not shadow else SHADOW
    legm = PANT if not shadow else SHADOW
    skin = SKIN if not shadow else SHADOW
    parts = {'root': root}
    hip = empty(name + 'hip', (0, 0, .72), root)
    parts['hip'] = hip
    torso = rbox(name + 'torso', (.82, .46, .84), .15, body, (0, 0, .42), hip)
    parts['torso'] = torso
    for sgn, k in ((1, 'R'), (-1, 'L')):
        leg = empty(name + 'leg' + k, (sgn * .21, 0, 0), hip)
        rbox(name + 'lg' + k, (.34, .4, .62), .13, legm, (0, 0, -.32), leg)
        if not shadow:
            rbox(name + 'sh' + k, (.37, .48, .17), .08, SHOE, (0, .03, -.64), leg)
        parts['leg' + k] = leg
        arm = empty(name + 'arm' + k, (sgn * .56, 0, .74), hip)
        rbox(name + 'am' + k, (.3, .34, .56), .13, body, (0, 0, -.27), arm)
        rbox(name + 'hd' + k, (.29, .33, .26), .12, skin, (0, 0, -.63), arm)
        parts['arm' + k] = arm
    head = empty(name + 'head', (0, 0, 1.22), hip)
    parts['head'] = head
    rbox(name + 'skull', (.86, .76, .76), .24, skin, (0, 0, .36), head)
    if shadow:
        parts['eyes'] = [ball(name + 'e' + str(i), (.05, .02, .075), RED_EYE, (x, .385, .4), head) for i, x in enumerate((-.17, .17))]
        return parts
    rbox(name + 'hoodback', (.72, .32, .3), .14, body, (0, -.26, .02), head)
    rbox(name + 'hair1', (.94, .84, .3), .14, HAIR, (0, -.02, .72), head)
    rbox(name + 'hair2', (.94, .24, .62), .11, HAIR, (0, -.36, .44), head)
    rbox(name + 'hair3', (.15, .62, .5), .07, HAIR, (-.43, -.08, .49), head)
    rbox(name + 'hair4', (.15, .62, .5), .07, HAIR, (.43, -.08, .49), head)
    for i, (x, h, w) in enumerate([(-.3, .26, .3), (-.03, .2, .3), (.26, .3, .32)]):
        rbox(name + 'bang' + str(i), (w, .12, h), .055, HAIR, (x, .36, .68 - h / 2 + .04), head)
    star(name + 'star', .1, GOLD, (.3, .4, .68), head)
    eyes, pupils, glints = [], [], []
    for x in (-.18, .18):
        eyes.append(ball(name + 'sc', (.105, .03, .13), WHITE, (x, .375, .38), head))
        pupils.append(ball(name + 'pu', (.066, .025, .086), DARK, (x, .392, .38), head))
        glints.append(ball(name + 'gl', (.02, .012, .024), GLINT, (x + .022, .414, .415), head, 16))
    parts['pupils'], parts['glints'] = pupils, glints
    for x in (-.29, .29):
        ball(name + 'bl', (.065, .012, .036), BLUSH, (x, .38, .25), head, 20)
    parts['mouth'] = ball(name + 'mouth', (.06, .012, .02), MOUTH, (0, .383, .17), head, 20)
    ball(name + 'h1', (.075, .03, .072), PINK, (-.052, .235, .52), hip, 20)
    ball(name + 'h2', (.075, .03, .072), PINK, (.052, .235, .52), hip, 20)
    tip = rbox(name + 'h3', (.105, .05, .105), .03, PINK, (0, .235, .455), hip, 8)
    tip.rotation_euler = (0, math.radians(45), 0)
    return parts


lucii = character('L')
guest = character('G', 1.42, True)

# ---------- world ----------
rbox('deck', (6.4, 170, .6), .22, DECK, (0, 30, -.3), n=16)
rbox('stripe', (.5, 170, .04), .02, STRIPE, (0, 30, .01), n=6)
for x in (-3.05, 3.05):
    tube('rail', .075, 170, RAIL, (x, 30, 1.05), rot=(math.pi / 2, 0, 0))
lamps = []
for i in range(22):
    y = -36 + i * 6
    for x in (-3.05, 3.05):
        tube('post', .07, 1.1, RAIL, (x, y, .5))
    if i % 2 == 0:
        for x in (-3.05, 3.05):
            tube('pole', .06, 2.6, RAIL, (x, y, 2.2))
            m = mat(f'lamp{i}{x}', (1, .9, .7), .3, (1, .68, .34), 7)
            ball('glow', (.24, .24, .24), m, (x, y, 3.6), None, 24)
            lamps.append((y, m))

ring = bpy.data.objects.new('ringm', None)
bm = bmesh.new()
for i in range(96):
    pass
bm.free()
bpy.ops.mesh.primitive_torus_add(major_radius=30, minor_radius=1.7, major_segments=160, minor_segments=32, location=(0, 76, 20), rotation=(math.pi / 2, 0, 0))
tor = bpy.context.active_object
tor.data.materials.append(RING)
for p in tor.data.polygons:
    p.use_smooth = True
bpy.ops.mesh.primitive_torus_add(major_radius=28.2, minor_radius=.42, major_segments=160, minor_segments=16, location=(0, 75, 20), rotation=(math.pi / 2, 0, 0))
tor2 = bpy.context.active_object
tor2.data.materials.append(RINGLOW)
for p in tor2.data.polygons:
    p.use_smooth = True

ball('sun', (17, 17, 17), SUN, (10, 260, 34), None, 48)
rnd = random.Random(11)
for i in range(60):
    cx, cy = rnd.uniform(-130, 130), rnd.uniform(-90, 210)
    if abs(cx) < 9:
        cx += 18 * (1 if cx >= 0 else -1)
    cz = rnd.uniform(-26, -12)
    for j in range(5):
        r = rnd.uniform(5, 13)
        ball('c', (r * 1.5, r, r * .62), CLOUD, (cx + rnd.uniform(-12, 12), cy + rnd.uniform(-8, 8), cz + rnd.uniform(-1, 2)), None, 28)
for cx, cy, s in [(-42, 26, 1.0), (46, 42, 1.3), (-58, 92, 1.5), (34, -12, .8)]:
    ball('hill', (15 * s, 13 * s, 6 * s), HILL, (cx, cy, -2 * s), None, 40)
    for k in range(4):
        tx, ty = cx + rnd.uniform(-7, 7) * s, cy + rnd.uniform(-6, 6) * s
        tube('tr', .5 * s, 3 * s, TRUNK, (tx, ty, 4.4 * s))
        ball('lf', (2.1 * s, 2.1 * s, 2.5 * s), LEAF, (tx, ty, 7 * s), None, 28)

# floating name tag
fc = bpy.data.curves.new('tag', 'FONT')
fc.body = 'Guest_0'
try:
    fc.font = bpy.data.fonts.load('C:/Windows/Fonts/ariblk.ttf')
except Exception:
    pass
fc.size, fc.extrude, fc.align_x = .34, .012, 'CENTER'
tag = link(bpy.data.objects.new('tag', fc))
fc.materials.append(mat('tagm', (1, .2, .2), .4, (1, .08, .1), 4))
tag.rotation_euler = (math.pi / 2, 0, math.pi)

# ---------- light and sky ----------
sunl = link(bpy.data.objects.new('sunl', bpy.data.lights.new('sunl', 'SUN')))
sunl.data.energy, sunl.data.angle, sunl.data.color = 4.2, math.radians(7), (1, .72, .5)
sunl.rotation_mode = 'QUATERNION'
sunl.rotation_quaternion = Vector((-.34, -1, -.24)).to_track_quat('-Z', 'Y')
fill = link(bpy.data.objects.new('fill', bpy.data.lights.new('fill', 'SUN')))
fill.data.energy, fill.data.angle, fill.data.color = 1.0, math.radians(40), (.62, .66, 1)
fill.rotation_mode = 'QUATERNION'
fill.rotation_quaternion = Vector((.5, 1, -.5)).to_track_quat('-Z', 'Y')
threat = link(bpy.data.objects.new('threat', bpy.data.lights.new('threat', 'POINT')))
threat.data.color, threat.data.shadow_soft_size = (1, .05, .08), 2

w = bpy.data.worlds.new('w')
sc.world = w
w.use_nodes = True
nt = w.node_tree
bg = next(n for n in nt.nodes if n.type == 'BACKGROUND')
tc, sep = nt.nodes.new('ShaderNodeTexCoord'), nt.nodes.new('ShaderNodeSeparateXYZ')
ramp = nt.nodes.new('ShaderNodeValToRGB')
nt.links.new(tc.outputs['Generated'], sep.inputs[0])
nt.links.new(sep.outputs['Z'], ramp.inputs['Fac'])
nt.links.new(ramp.outputs[0], bg.inputs['Color'])
cr = ramp.color_ramp
cr.elements[0].position, cr.elements[0].color = .0, (1, .46, .30, 1)
cr.elements[1].position, cr.elements[1].color = .62, (.08, .10, .42, 1)
e = cr.elements.new(.08)
e.color = (1, .50, .42, 1)
e = cr.elements.new(.26)
e.color = (.62, .30, .62, 1)
bg.inputs['Strength'].default_value = 1.15

# ---------- render ----------
cam = link(bpy.data.objects.new('cam', bpy.data.cameras.new('cam')))
cam.rotation_mode = 'QUATERNION'
sc.camera = cam
cam.data.sensor_fit, cam.data.sensor_height = 'VERTICAL', 36
cam.data.clip_end = 2000
cam.data.dof.use_dof = True
r = sc.render
for eng in ('BLENDER_EEVEE', 'BLENDER_EEVEE_NEXT'):
    try:
        r.engine = eng
        break
    except TypeError:
        pass
print('ENGINE', r.engine)
r.resolution_x, r.resolution_y, r.resolution_percentage = 1080, 1920, SCALE
r.image_settings.file_format = 'PNG'
r.fps = 30
ee = sc.eevee
for k, v in (('taa_render_samples', SAMPLES), ('use_raytracing', True), ('use_shadows', True), ('shadow_ray_count', 2), ('shadow_step_count', 8), ('use_fast_gi', True)):
    try:
        setattr(ee, k, v)
    except Exception as ex:
        print('skip', k, ex)
try:
    sc.view_settings.view_transform = 'AgX'
    sc.view_settings.look = 'AgX - Punchy'
except Exception as ex:
    print('look', ex)


def sm(a, b, x):
    x = max(0, min(1, (x - a) / (b - a)))
    return x * x * (3 - 2 * x)


def ly(f):
    return -8 + .062 * min(f, 92) + .006 * max(0, min(f, 100) - 92)


def aim(loc, tgt, lens, roll=0.0, fstop=8.0, focus=None):
    loc, tgt = Vector(loc), Vector(tgt)
    cam.location = loc
    d = tgt - loc
    q = d.to_track_quat('-Z', 'Y')
    cam.rotation_quaternion = q @ Quaternion((0, 0, 1), math.radians(roll))
    cam.data.lens = lens
    cam.data.dof.aperture_fstop = fstop
    cam.data.dof.focus_distance = focus if focus else d.length


BODY_HIDE = [o for o in bpy.data.objects if o.name.startswith('L') and not any(s in o.name for s in ('am', 'hd', 'arm', 'hip'))]


def pose(f):
    y = ly(f)
    root = lucii['root']
    root.location = (0, y, 0)
    walking = 1 - sm(90, 98, f)
    ph = f * .34
    sw = math.sin(ph) * .55 * walking
    lucii['legL'].rotation_euler = (sw, 0, 0)
    lucii['legR'].rotation_euler = (-sw, 0, 0)
    raise_ = sm(84, 96, f)
    jolt = sm(125, 130, f)
    lucii['armL'].rotation_euler = (-sw * .9 + raise_ * 1.32 + jolt * .9, 0, -.05 - .12 * jolt)
    lucii['armR'].rotation_euler = (sw * .9 + raise_ * 1.32 + jolt * .9, 0, .05 + .12 * jolt)
    lucii['hip'].location = (0, 0, .72 + abs(math.sin(ph)) * .05 * walking)
    lucii['hip'].rotation_euler = (.04 * walking, 0, math.sin(ph) * .05 * walking)
    lucii['head'].rotation_euler = (.1 * sm(100, 112, f), 0, math.sin(ph) * -.05 * walking)
    # eyes: wander, then lock and shrink
    look = math.sin(f * .07) * .018 * (1 - sm(60, 70, f))
    shrink = 1 - .58 * sm(110, 116, f)
    for p, g, x in zip(lucii['pupils'], lucii['glints'], (-.18, .18)):
        p.location.x = x + look
        p.scale = (shrink, 1, shrink)
        g.location.x = x + .022 + look
    open_ = sm(112, 119, f)
    lucii['mouth'].scale = (1 - .35 * open_, 1, 1 + 2.8 * open_)

    gv = f >= 70
    gy = 18.0
    if f >= 125:
        gy = y + 5.2
    elif f >= 96:
        gy = 18 - (f - 96) * .1
    g = guest['root']
    g.location = (0, gy, 0)
    g.rotation_euler = (0, 0, math.pi)
    g.hide_render = not gv
    for o in g.children_recursive:
        o.hide_render = not gv
    tag.hide_render = not gv or f >= 125
    tag.location = (0, gy, 3.7)
    if 70 <= f < 76:
        g.location.x = random.Random(f).uniform(-.5, .5)
    guest['armL'].rotation_euler = guest['armR'].rotation_euler = (0, 0, 0)
    guest['head'].rotation_euler = (0, 0, .35 * sm(127, 146, f) * math.sin(f * .2))
    set_emit(RED_EYE, 0 if f < 96 else 40)

    # lamps die in a wave that runs toward Lucii, then the ring wakes
    front = 54 - sm(92, 128, f) * 66
    for ly_, m in lamps:
        set_emit(m, 7 if ly_ < front else .02)
    set_emit(RINGLOW, 26 * sm(100, 128, f))
    sunl.data.energy = 4.2 - 2.9 * sm(100, 130, f)
    bg.inputs['Strength'].default_value = 1.15 - .72 * sm(100, 132, f)
    threat.location = (0, y + 3, 2.2)
    threat.data.energy = 620 * sm(106, 130, f) * (1 + .15 * math.sin(f * 1.3))

    hide = 83 <= f <= 104
    for o in BODY_HIDE:
        o.hide_render = hide


def noise(f, a):
    return a * (math.sin(f * .71) + .6 * math.sin(f * 1.33 + 1) + .3 * math.sin(f * 2.9))


def shot(f):
    y = ly(f)
    L = Vector((0, y, 0))
    if f <= 32:  # drone descending past the bridge
        u = (f - 1) / 31
        aim((26 - 11 * u, y - 34 + 8 * u, 34 - 19 * u), (0, y + 12, 1 + 5 * u), 26, roll=-3 + 3 * u, fstop=32)
    elif f <= 58:  # worm's eye as she walks over the lens
        aim((.85, -3.7, .2), L + Vector((0, 0, 2.05)), 15, roll=-5, fstop=16)
    elif f <= 82:  # over the shoulder, rack focus to the far end
        k = sm(66, 74, f)
        foc = (1 - k) * 2.4 + k * (18 - y + 2.2)
        aim(L + Vector((-.88, -2.3, 2.2)), (0, 18, 2.5), 62, fstop=1.4, focus=foc)
    elif f <= 104:  # first person, handheld
        u = (f - 83) / 21
        loc = L + Vector((noise(f, .022), -.42, 1.82 + noise(f + 9, .02)))
        aim(loc, (noise(f + 3, .32), 18, 2.0 + noise(f + 5, .22)), 24 + 16 * u * u, roll=noise(f + 7, 1.3), fstop=22)
    elif f <= 124:  # extreme close-up on the eyes, slow dolly
        u = (f - 105) / 19
        aim(L + Vector((.1, 1.55 - .5 * u, 2.1)), L + Vector((0, .3, 2.1)), 75, roll=2, fstop=1.2)
    else:  # dolly zoom past the guest's shoulder
        u = (f - 125) / 25
        dist = 7.2 + 8 * sm(0, 1, u)
        tgt = L + Vector((0, 0, 1.45))
        lens = 13.2 * dist / 7.2 * .95 + 8
        aim(tgt + Vector((1.15, dist, 1.9)), tgt, lens, roll=9 + 5 * u, fstop=2.2)


for f in FRAMES:
    sc.frame_set(f)
    pose(f)
    shot(f)
    r.filepath = os.path.join(OUTDIR, f'f{f:04d}.png')
    bpy.ops.render.render(write_still=True)
    print('DONE', f, flush=True)
