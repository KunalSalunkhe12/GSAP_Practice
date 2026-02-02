gsap.to("#box", {
    x: 800,
    duration: 2,
    delay: 1,
    backgroundColor: "blue",
    rotate: 360,
    borderRadius: "50%", //spcl char in strings
    repeat: -1, // 1, 2, or -1 for infinite
    yoyo: true // false
})

gsap.from("h1", {
    y:100,
    duration: 1,
    delay: 0.5,
    stagger: 0.2 // -1 for reverse
})

// gsap.to("#box", {
//     x: 800,
//     duration: 3,
//     delay: 1,
//     backgroundColor: "blue",
//     rotate: 360,
//     borderRadius: "50%"
// })