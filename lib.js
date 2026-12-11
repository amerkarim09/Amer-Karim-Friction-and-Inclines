// Amer Karim Friction and Inclines - normal force, friction, the angle of repose and sliding on a slope (no DOM)
(function (root) {
  'use strict';
  var G = 9.8;

  function pos(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function mu(v, name) {
    var n = real(v, name);
    if (n < 0 || n > 2) throw new Error('معامل الاحتكاك ' + name + ' لازم يكون بين 0 و2');
    return n;
  }
  function angle(v, name) {
    var a = real(v, name);
    if (a <= 0 || a >= 90) throw new Error('الزاوية ' + name + ' لازم تكون بين صفر و90 درجة');
    return a;
  }
  function gravity(g) { return g === undefined ? G : pos(g, 'g'); }

  // On level ground the normal force is the weight
  function normalFlat(mass, g) { return pos(mass, 'الكتلة') * gravity(g); }
  // On a slope the normal force is the component of the weight across the slope
  function normalIncline(mass, angleDeg, g) {
    return pos(mass, 'الكتلة') * gravity(g) * Math.cos(angle(angleDeg, 'الميل') * Math.PI / 180);
  }
  // The part of the weight that pulls the body down the slope
  function downSlope(mass, angleDeg, g) {
    return pos(mass, 'الكتلة') * gravity(g) * Math.sin(angle(angleDeg, 'الميل') * Math.PI / 180);
  }

  function frictionForce(coefficient, normal) {
    return mu(coefficient, 'الاحتكاك') * pos(normal, 'القوة العمودية');
  }
  function maxStatic(mass, angleDeg, staticCoefficient, g) {
    return frictionForce(staticCoefficient, normalIncline(mass, angleDeg, g));
  }

  // The net force down the slope with kinetic friction acting against the motion
  function netOnIncline(mass, angleDeg, kineticCoefficient, g) {
    return downSlope(mass, angleDeg, g) - frictionForce(kineticCoefficient, normalIncline(mass, angleDeg, g));
  }
  function accelerationOnIncline(mass, angleDeg, kineticCoefficient, g) {
    var m = pos(mass, 'الكتلة');
    return netOnIncline(m, angleDeg, kineticCoefficient, g) / m;
  }

  // Will it slide at all, and at what angle does it start
  function slides(mass, angleDeg, staticCoefficient, g) {
    return downSlope(mass, angleDeg, g) > maxStatic(mass, angleDeg, staticCoefficient, g);
  }
  function angleOfRepose(staticCoefficient) {
    return Math.atan(mu(staticCoefficient, 'الاحتكاك')) * 180 / Math.PI;
  }

  // How far a body slides before stopping, from its kinetic energy against friction on level ground
  function stoppingDistance(speed, kineticCoefficient, g) {
    var v = pos(speed, 'السرعة'), k = mu(kineticCoefficient, 'الاحتكاك'), gg = gravity(g);
    if (k === 0) throw new Error('من غير احتكاك الجسم مش بيقف');
    return v * v / (2 * k * gg);
  }

  // The force you have to push with to keep a body moving up the slope at a steady speed
  function pushUpIncline(mass, angleDeg, kineticCoefficient, g) {
    return downSlope(mass, angleDeg, g) + frictionForce(kineticCoefficient, normalIncline(mass, angleDeg, g));
  }

  var api = {
    G: G,
    normalFlat: normalFlat,
    normalIncline: normalIncline,
    downSlope: downSlope,
    frictionForce: frictionForce,
    maxStatic: maxStatic,
    netOnIncline: netOnIncline,
    accelerationOnIncline: accelerationOnIncline,
    slides: slides,
    angleOfRepose: angleOfRepose,
    stoppingDistance: stoppingDistance,
    pushUpIncline: pushUpIncline
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Friction = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);