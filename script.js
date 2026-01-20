// Main JavaScript file with jQuery
$(document).ready(function() {
    console.log('Bella Tavola Landing Page Loaded!');

    // Navbar scroll effect
    $(window).scroll(function() {
        if ($(this).scrollTop() > 50) {
            $('.navbar').addClass('scrolled');
        } else {
            $('.navbar').removeClass('scrolled');
        }
    });

    // Mobile menu toggle
    $('#hamburger').click(function() {
        $(this).toggleClass('active');
        $('#nav-menu').toggleClass('active');
        
        // Animate hamburger
        if ($(this).hasClass('active')) {
            $(this).find('span:nth-child(1)').css({
                'transform': 'rotate(45deg) translate(5px, 5px)'
            });
            $(this).find('span:nth-child(2)').css({
                'opacity': '0'
            });
            $(this).find('span:nth-child(3)').css({
                'transform': 'rotate(-45deg) translate(7px, -6px)'
            });
        } else {
            $(this).find('span').css({
                'transform': 'none',
                'opacity': '1'
            });
        }
    });

    // Close mobile menu when clicking on a link
    $('.nav-link').click(function() {
        $('#nav-menu').removeClass('active');
        $('#hamburger').removeClass('active');
        $('#hamburger').find('span').css({
            'transform': 'none',
            'opacity': '1'
        });
    });

    // Smooth scroll for navigation links
    $('a[href^="#"]').click(function(e) {
        e.preventDefault();
        
        var target = $(this).attr('href');
        if (target !== '#') {
            $('html, body').animate({
                scrollTop: $(target).offset().top - 70
            }, 800);
        }
    });

    // Active navigation link on scroll
    $(window).scroll(function() {
        var scrollPos = $(window).scrollTop() + 100;
        
        $('.nav-link').each(function() {
            var currLink = $(this);
            var refElement = $(currLink.attr('href'));
            
            if (refElement.length) {
                if (refElement.offset().top <= scrollPos && 
                    refElement.offset().top + refElement.height() > scrollPos) {
                    $('.nav-link').removeClass('active');
                    currLink.addClass('active');
                }
            }
        });
    });

    // Scroll animations
    function isElementInViewport(el) {
        var rect = el.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }

    function animateOnScroll() {
        $('.menu-card, .gallery-item, .testimonial-card').each(function() {
            if (isElementInViewport(this)) {
                $(this).addClass('fade-in');
            }
        });
    }

    $(window).scroll(animateOnScroll);
    animateOnScroll(); // Initial check

    // Gallery lightbox effect (simple version)
    $('.gallery-item').click(function() {
        var imgSrc = $(this).find('img').attr('src');
        var lightbox = $('<div class="lightbox"></div>');
        var img = $('<img>').attr('src', imgSrc);
        var close = $('<span class="lightbox-close">&times;</span>');
        
        lightbox.append(close).append(img);
        $('body').append(lightbox);
        
        setTimeout(function() {
            lightbox.addClass('active');
        }, 10);
        
        // Close lightbox
        close.click(function() {
            lightbox.removeClass('active');
            setTimeout(function() {
                lightbox.remove();
            }, 300);
        });
        
        lightbox.click(function(e) {
            if (e.target === this) {
                lightbox.removeClass('active');
                setTimeout(function() {
                    lightbox.remove();
                }, 300);
            }
        });
    });

    // Add lightbox styles dynamically
    $('<style>')
        .prop('type', 'text/css')
        .html(`
            .lightbox {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background-color: rgba(0, 0, 0, 0.9);
                display: flex;
                align-items: center;
                justify-content: center;
                z-index: 10000;
                opacity: 0;
                transition: opacity 0.3s ease;
            }
            .lightbox.active {
                opacity: 1;
            }
            .lightbox img {
                max-width: 90%;
                max-height: 90%;
                object-fit: contain;
            }
            .lightbox-close {
                position: absolute;
                top: 20px;
                right: 40px;
                font-size: 50px;
                color: white;
                cursor: pointer;
                transition: color 0.3s ease;
            }
            .lightbox-close:hover {
                color: #D4AF37;
            }
        `)
        .appendTo('head');

    // Contact form submission
    $('#contact-form').submit(function(e) {
        e.preventDefault();
        
        var name = $('#name').val();
        var email = $('#email').val();
        var phone = $('#phone').val();
        var date = $('#date').val();
        var time = $('#time').val();
        var guests = $('#guests').val();
        var message = $('#message').val();
        
        // Basic validation
        if (!name || !email || !phone || !date || !time || !guests) {
            alert('Por favor, preencha todos os campos obrigatórios.');
            return;
        }
        
        // Email validation
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Por favor, insira um email válido.');
            return;
        }
        
        // Success message
        var successMessage = $('<div class="success-message"></div>')
            .text('Reserva enviada com sucesso! Entraremos em contato em breve.')
            .css({
                'position': 'fixed',
                'top': '50%',
                'left': '50%',
                'transform': 'translate(-50%, -50%)',
                'background-color': '#D4AF37',
                'color': '#2C1810',
                'padding': '30px 50px',
                'border-radius': '12px',
                'box-shadow': '0 8px 30px rgba(0, 0, 0, 0.3)',
                'z-index': '10000',
                'font-size': '18px',
                'font-weight': '600',
                'text-align': 'center',
                'opacity': '0',
                'transition': 'opacity 0.3s ease'
            });
        
        $('body').append(successMessage);
        
        setTimeout(function() {
            successMessage.css('opacity', '1');
        }, 10);
        
        setTimeout(function() {
            successMessage.css('opacity', '0');
            setTimeout(function() {
                successMessage.remove();
            }, 300);
        }, 3000);
        
        // Reset form
        this.reset();
        
        // Log form data (in production, this would be sent to a server)
        console.log('Reserva:', {
            name: name,
            email: email,
            phone: phone,
            date: date,
            time: time,
            guests: guests,
            message: message
        });
    });

    // Newsletter form submission
    $('.newsletter-form').submit(function(e) {
        e.preventDefault();
        
        var email = $(this).find('input[type="email"]').val();
        
        if (!email) {
            alert('Por favor, insira seu email.');
            return;
        }
        
        var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Por favor, insira um email válido.');
            return;
        }
        
        alert('Obrigado por se inscrever em nossa newsletter!');
        this.reset();
        
        console.log('Newsletter subscription:', email);
    });

    // Parallax effect for hero section
    $(window).scroll(function() {
        var scrolled = $(window).scrollTop();
        $('.hero-image').css('transform', 'translateY(' + (scrolled * 0.5) + 'px)');
    });

    // Add hover effect to menu cards
    $('.menu-card').hover(
        function() {
            $(this).find('.menu-image img').css('transform', 'scale(1.1)');
        },
        function() {
            $(this).find('.menu-image img').css('transform', 'scale(1)');
        }
    );

    // Counter animation for stats (if needed in future)
    function animateCounter(element, target, duration) {
        var start = 0;
        var increment = target / (duration / 16);
        var timer = setInterval(function() {
            start += increment;
            if (start >= target) {
                element.text(target);
                clearInterval(timer);
            } else {
                element.text(Math.floor(start));
            }
        }, 16);
    }

    // Add loading animation
    $(window).on('load', function() {
        $('body').addClass('loaded');
    });

    // Prevent default behavior for empty links
    $('a[href="#"]').click(function(e) {
        e.preventDefault();
    });
});