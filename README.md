# ⬆️ OneUp Technical Test

This is my solution to OneUp’s technical test.

## The problem

The following is the task brief [taken from Codewars](https://www.codewars.com/kata/52aebd2423b44356b8000578), bearing in mind that the brief is written in American English, and so the requirements necessitate the use of the American form of the word _“color”_ [sic]:

> ### Happy holidays, fellow code warriors!
>
> Santa just finished taking a data structures course, and thought it would be a great idea to build a binary Christmas tree! All of Santa’s helpers created a binary Christmas tree, but not all of them meet his requirements. Can you write some code to validate the binary Christmas trees?
>
> ### Valid binary Christmas tree
>
> Write a function `isValidTree` that accepts a binary tree, and returns `true` if it meets Santa’s requrements, `false` otherwise. Since the tree is a binary tree, each node can have 0, 1, or 2 children. The `left` and `right` properties can be used to access the current node’s left and right children. All nodes have an `ornament` property, which is the name of the ornament, and a `color` property, which represents the color of the ornament.
>
> ### Santa’s binary Christmas tree requirements
>
> A valid binary Christmas tree will meet the following requirements:
>
> - Root node has a _“star”_ ornament.
> - Nodes with zero children (excluding the root node) have a _“blue”_ colored ornament.
> - Nodes with one or two children (excluding the root node) have a _“red”_ colored ornament.
>
> ### Examples
>
> ```js
> isValidTree({
>     ornament: "star",
>     color: "yellow"
> }) // => returns `true`
>
> isValidTree({
>     ornament: "star",
>     color: "yellow",
>     left: {
>         ornament: "candy cane",
>         color: "blue"
>     }
> }) // => returns `true`
>
> isValidTree({
>     ornament: "star",
>     color: "yellow",
>     left: {
>         ornament: "stocking",
>         color: "red"
>     }
> }) // => returns `false`
> ```

## My solution

I opted for a simple **Node.js** project, written in **TypeScript** and tested using **Jest**, as it meant I could get up-and-running quickly with minimal boilerplate. I used **GitHub Copilot** within VS Code to bootstrap the project swiftly, and manually tidied-up the result. From there, I took a **TDD approach** to the problem, given the problem lent itself well to being developed with a test-driven mentality — the function being implemented is a pure function (deterministic with no side-effects), and the requirements are well-defined, so first writing all test cases and then writing the implementation to gradually make all tests pass made sense. I also chose a **recursive** solution to the problem rather than iterative, given trees are recursive data structures, so traversing the structure to test it meant a recursive algorithm made the most sense, both in terms of efficiency and elegance of the solution.

## Author

Emma Davies-Wilcox ([@emmadavieswilcox](https://www.github.com/emmadavieswilcox))
