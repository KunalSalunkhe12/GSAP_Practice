// gsap.from("#box", {
//     opacity: 0,
//     scale: 0,
//     duration: 2,
//     rotate: 90,
//     scrollTrigger: {
//         trigger: "#box",
//         scroller: "body",
//         markers: {startColor: "white", endColor: "white", fontSize: "18px", fontWeight: "bold", indent: 20},
//         start: "top 60%",
//         end: "top 30%",
//         scrub: 2
//     }
// })

gsap.to("#page2 h1", {
  transform: "translateX(-100%)",
  scrollTrigger: {
    trigger: "#page2", // use parent id when using pin property
    scroller: "body",
    markers: {
      startColor: "white",
      endColor: "white",
      fontSize: "18px",
      fontWeight: "bold",
      indent: 20,
    },
    start: "top -10%",
    end: "top -100%",
    scrub: 2,
    pin: true,
  },
});
