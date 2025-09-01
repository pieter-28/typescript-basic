describe("Hello", function () {
  it("should say hello", function () {
    const name = "world";

    expect(`Hello ${name}`).toBe("Hello world");
  });
});
