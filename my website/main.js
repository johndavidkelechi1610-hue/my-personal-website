// jQuery for enhanced functionality
$(document).ready(function() {
    'use strict';

    // Navbar scroll effect
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });

    // Mobile menu toggle
    $('.hamburger').click(function() {
        $('.nav-menu').toggleClass('active');
        $(this).toggleClass('active');
    });

    // Smooth scrolling for navigation links
    $('.nav-link, .btn').click(function(e) {
        if (this.hash !== '') {
            e.preventDefault();
            const hash = this.hash;
            
            $('html, body').animate({
                scrollTop: $(hash).offset().top - 70
            }, 800);
            
            // Close mobile menu after clicking
            $('.nav-menu').removeClass('active');
            $('.hamburger').removeClass('active');
        }
    });

    // Active navigation link on scroll
    $(window).scroll(function() {
        const scrollPos = $(document).scrollTop() + 100;
        
        $('.nav-link').each(function() {
            const section = $(this).attr('href');
            if ($(section).length > 0) {
                const top = $(section).offset().top;
                const bottom = top + $(section).outerHeight();
                
                if (scrollPos >= top && scrollPos <= bottom) {
                    $('.nav-link').removeClass('active');
                    $(this).addClass('active');
                }
            }
        });
    });

    // Portfolio filtering
    $('.filter-btn').click(function() {
        const filterValue = $(this).data('filter');
        
        $('.filter-btn').removeClass('active');
        $(this).addClass('active');
        
        if (filterValue === 'all') {
            $('.portfolio-item').show();
        } else {
            $('.portfolio-item').each(function() {
                if ($(this).data('category') === filterValue) {
                    $(this).show();
                } else {
                    $(this).hide();
                }
            });
        }
    });

    // Animate skill bars on scroll
    function animateSkillBars() {
        $('.progress').each(function() {
            const progress = $(this).data('progress');
            $(this).css('width', progress);
        });
    }

    // Trigger skill bar animation when about section is visible
    $(window).scroll(function() {
        const aboutSection = $('#about');
        const aboutTop = aboutSection.offset().top;
        const aboutBottom = aboutTop + aboutSection.outerHeight();
        const scrollPos = $(document).scrollTop() + $(window).height();
        
        if (scrollPos > aboutTop && scrollPos < aboutBottom + 200) {
            animateSkillBars();
        }
    });

    // Form validation
    $('#contactForm').submit(function(e) {
        e.preventDefault();
        
        const name = $('#name').val();
        const email = $('#email').val();
        const message = $('#message').val();
        
        // Simple validation
        if (name.trim() === '') {
            alert('Please enter your name');
            return;
        }
        
        if (email.trim() === '') {
            alert('Please enter your email');
            return;
        }
        
        if (!isValidEmail(email)) {
            alert('Please enter a valid email address');
            return;
        }
        
        if (message.trim() === '') {
            alert('Please enter your message');
            return;
        }
        
        // Success message
        alert('Message sent successfully! (Demo)');
        $('#contactForm')[0].reset();
    });
    
    // Email validation function
    function isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }
    // Scroll reveal animation
    function revealOnScroll() {
        const windowHeight = $(window).height();
        const scrollTop = $(window).scrollTop();
        
        $('.section').each(function() {
            const elementTop = $(this).offset().top;
            const elementVisible = 150;
            
            if (scrollTop + windowHeight > elementTop + elementVisible) {
                $(this).addClass('fade-in');
            }
        });
    }

    $(window).scroll(revealOnScroll);
    revealOnScroll();

    // Add hover effects on portfolio items
    $('.portfolio-item').hover(
        function() {
            $(this).find('.portfolio-overlay').css('bottom', '0');
        },
        function() {
            $(this).find('.portfolio-overlay').css('bottom', '-100%');
        }
    );

    // Typing effect for home section (optional)
    const texts = ['Web Developer', 'Designer', 'Problem Solver'];
    let count = 0;
    let index = 0;
    let currentText = '';
    let letter = '';
    
    (function type() {
        if (count === texts.length) {
            count = 0;
        }
        currentText = texts[count];
        letter = currentText.slice(0, ++index);
        
        $('.home-text h2').text('Hi, I am a ' + letter);
        
        if (letter.length === currentText.length) {
            count++;
            index = 0;
            setTimeout(type, 2000);
        } else {
            setTimeout(type, 100);
        }
    }());
});