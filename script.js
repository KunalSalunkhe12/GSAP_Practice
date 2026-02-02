const tl = gsap.timeline()

tl.from("#logo", {
    x: -20,
    delay: 0.5,
    duration: 1,
    opacity: 0
})

tl.from("li", {
    x: 20,
    duration: 1,
    opacity: 0,
    stagger: 0.2
})

tl.from("h1", {
    y: -20,
    duration: 1,
    opacity: 0,
})