import { test } from "node:test";
import assert from "node:assert/strict";
import { makeSanitizer } from "../scripts/thor/sanitize.mjs";

const s = makeSanitizer(["thor-lab-01", "jdoe", "private-app"]);

test("redacts IPv4 but keeps loopback", () => {
  assert.equal(s("inet 172.16.5.9 and 127.0.0.1"), "inet <ip> and 127.0.0.1");
});
test("redacts MAC addresses and GPU UUIDs", () => {
  assert.equal(s("link/ether 3c:6d:66:01:02:03"), "link/ether <mac>");
  assert.equal(s("GPU 0: NVIDIA Thor (UUID: GPU-1234abcd-1111-2222-3333-444455556666)"), "GPU 0: NVIDIA Thor (UUID: GPU-<uuid>)");
});
test("redacts configured secrets (hostname, user, private names)", () => {
  assert.equal(s("jdoe@thor-lab-01 ran private-app:latest"), "<redacted>@<redacted> ran <redacted>:latest");
});
test("redacts serial numbers", () => {
  assert.equal(s("Serial Number: 1425123456789"), "Serial Number: <serial>");
});
test("strips ANSI colour codes, carriage returns and NUL bytes", () => {
  assert.equal(s("\x1b[31mred\x1b[0m\r\nok\0"), "red\nok");
});
test("does not mangle version strings or timestamps", () => {
  assert.equal(s("Docker 28.5.1 at 11:45:10, CUDA 13.0"), "Docker 28.5.1 at 11:45:10, CUDA 13.0");
});
