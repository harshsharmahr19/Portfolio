$(document).ready(function(){
    $(window).scroll(function(){
        // sticky navbar on scroll script
        if(this.scrollY > 20){
            $('.navbar').addClass("sticky");
        }else{
            $('.navbar').removeClass("sticky");
        }
        
        // scroll-up button show/hide script
        if(this.scrollY > 500){
            $('.scroll-up-btn').addClass("show");
        }else{
            $('.scroll-up-btn').removeClass("show");
        }
    });

    // slide-up script
    $('.scroll-up-btn').click(function(){
        $('html').animate({scrollTop: 0});
        // removing smooth scroll on slide-up button click
        $('html').css("scrollBehavior", "auto");
    });

    $('.navbar .menu li a').click(function(){
        // applying again smooth scroll on menu items click
        $('html').css("scrollBehavior", "smooth");
    });

    // toggle menu/navbar script
    $('.menu-btn').click(function(){
        $('.navbar .menu').toggleClass("active");
        $('.menu-btn i').toggleClass("active");
    });

    // typing text animation script
    var typed = new Typed(".typing", {
        strings: ["YouTuber", "Developer", "Blogger", "Designer", "Freelancer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });

    var typed = new Typed(".typing-2", {
        strings: ["YouTuber", "Developer", "Blogger", "Designer", "Freelancer"],
        typeSpeed: 100,
        backSpeed: 60,
        loop: true
    });

    // owl carousel script
    $('.carousel').owlCarousel({
        margin: 20,
        loop: true,
        autoplay: true,
        autoplayTimeOut: 2000,
        autoplayHoverPause: true,
        responsive: {
            0:{
                items: 1,
                nav: false
            },
            600:{
                items: 2,
                nav: false
            },
            1000:{
                items: 3,
                nav: false
            }
        }
    });
    
});


/* Cinematic scroll choreography — preserves the original carousel autoplay */
$(function () {
  if (!('IntersectionObserver' in window)) return;
  var groups = [
    { selector: '#about .about-content .left', direction: 'motion-left' },
    { selector: '#about .about-content .right, #about .social-icons', direction: 'motion-right' },
    { selector: '#services .serv-content .card', direction: '' },
    { selector: '#portfolio .work-list .work', direction: '' },
    { selector: '#skills .skills-content', direction: '' },
    { selector: '#teams .carousel .card', direction: '' },
    { selector: '#contact .contact-content .column', direction: '' },
    { selector: 'section .title, #portfolio .title', direction: '' }
  ];
  var targets = [];
  groups.forEach(function (group) {
    document.querySelectorAll(group.selector).forEach(function (el, index) {
      el.classList.add('motion-reveal');
      if (group.direction) el.classList.add(group.direction);
      el.style.setProperty('--motion-delay', (index % 3) * 130 + 'ms');
      targets.push(el);
    });
  });
  var observer = new IntersectionObserver(function (entries, obs) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      obs.unobserve(entry.target);
    });
  }, { threshold: 0.16, rootMargin: '0px 0px -55px 0px' });
  targets.forEach(function (el) { observer.observe(el); });
});
