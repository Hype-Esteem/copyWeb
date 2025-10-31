
gsap.to("#nav", {
    backgroundColor: "#000",
    height: "120px",
    duration: 0.5,
    delay: 0,
    scrollTrigger: {
        trigger: "#nav",
        scroller: "body",
        markers: true,
        start: "top -10",
        scrub: 1,
    }
})

gsap.to("#main", {
    backgroundColor: "#000",
    duration: 1,
    scrollTrigger: {
        trigger: "#main",
        scroll: "body",
        start: "top -10%",
        end: "top -70%",
        scrub: 2,
    
    }
})

