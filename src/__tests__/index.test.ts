import { helloWorld } from "../index";

describe("helloWorld", () => {
    it("should return the string “Hello, world!”", () => {
        expect(helloWorld()).toBe("Hello, world!");
    });

    it("should not return an empty string", () => {
        expect(helloWorld()).not.toBe("");
    });

    it("should return a string type", () => {
        expect(typeof helloWorld()).toBe("string");
    });
});
