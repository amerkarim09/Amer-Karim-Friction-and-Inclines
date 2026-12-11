import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const F = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("the normal force on level ground and on a slope", () => {
  close(F.normalFlat(10), 98, 1e-12, "ten kilograms on level ground");
  close(F.normalIncline(10, 30), 98 * Math.cos(Math.PI / 6), 1e-12, "the same mass on a thirty degree slope");
  close(F.normalIncline(10, 60), 98 * 0.5, 1e-12, "steeper means a smaller normal force");
  close(F.downSlope(10, 30), 98 * 0.5, 1e-12, "and the pull down the slope grows");
  assert.throws(() => F.normalIncline(10, 90), /بين صفر و90/);
});

test("friction is the coefficient times the normal force", () => {
  close(F.frictionForce(0.4, 98), 39.2, 1e-12, "0.4 of a hundred newtons");
  close(F.maxStatic(10, 30, 0.4), 0.4 * 98 * Math.cos(Math.PI / 6), 1e-12, "the maximum static friction on the slope");
  assert.throws(() => F.frictionForce(-1, 98), /بين 0 و2/);
});

test("the net force and the acceleration down a slope", () => {
  const net = F.netOnIncline(10, 30, 0.2);
  close(net, 49 - 0.2 * 98 * Math.cos(Math.PI / 6), 1e-12, "weight along the slope minus friction");
  close(F.accelerationOnIncline(10, 30, 0.2), net / 10, 1e-12, "divided by the mass");
  close(F.accelerationOnIncline(10, 30, 0), 9.8 * 0.5, 1e-12, "with no friction it is g sin A");
});

test("whether it slides, and the angle where it starts", () => {
  assert.equal(F.slides(10, 30, 0.2), true, "thirty degrees beats a coefficient of 0.2");
  assert.equal(F.slides(10, 10, 0.9), false, "a shallow slope with a lot of grip holds");
  close(F.angleOfRepose(1), 45, 1e-12, "a coefficient of one starts sliding at forty five degrees");
  close(F.angleOfRepose(Math.tan(30 * Math.PI / 180)), 30, 1e-9, "and back");
});

test("the stopping distance from friction", () => {
  close(F.stoppingDistance(10, 0.5), 100 / (2 * 0.5 * 9.8), 1e-12, "ten metres a second on a coefficient of 0.5");
  close(F.stoppingDistance(20, 0.5), 4 * F.stoppingDistance(10, 0.5), 1e-9, "twice the speed is four times the distance");
  assert.throws(() => F.stoppingDistance(10, 0), /مش بيقف/);
});

test("the push needed to keep a body moving up the slope", () => {
  const push = F.pushUpIncline(10, 30, 0.2);
  close(push, F.downSlope(10, 30) + 0.2 * 98 * Math.cos(Math.PI / 6), 1e-12, "weight along the slope plus friction");
  assert.ok(push > F.downSlope(10, 30), "pushing up always needs more than the weight component");
});

test("nonsense input is refused, not guessed", () => {
  assert.throws(() => F.normalFlat(0), /أكبر من صفر/);
  assert.throws(() => F.normalFlat("abc"), /مش رقم/);
  assert.throws(() => F.angleOfRepose(3), /بين 0 و2/);
});