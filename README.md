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

## Author

Emma Davies-Wilcox ([@emmadavieswilcox](https://www.github.com/emmadavieswilcox))
