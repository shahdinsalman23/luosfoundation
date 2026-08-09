     $(document).ready(function() {
            // 1. Initialize AOS
            AOS.init({
                duration: 900,
                once: false
            });

            // 2. Initialize Slick Carousel
            $('.luos-carousel-container').slick({
                slidesToShow: 3,
                slidesToScroll: 1,
                autoplay: false,
                arrows: false,
                dots: false,
                infinite: true,
                responsive: [
                    {
                        breakpoint: 991,
                        settings: {
                            slidesToShow: 2,
                        }
                    },
                    {
                        breakpoint: 767,
                        settings: {
                            slidesToShow: 1,
                        }
                    }
                ]
            });

            // Custom Slick Navigation
            $('.luos-carousel-next').on('click', function() {
                $('.luos-carousel-container').slick('slickNext');
            });
            $('.luos-carousel-prev').on('click', function() {
                $('.luos-carousel-container').slick('slickPrev');
            });

            // Update carousel counter
            var totalSlides = $('.luos-carousel-container').slick('getSlick').slideCount;
            $('.luos-total-slides').text(totalSlides.toString().padStart(2, '0'));
            
            $('.luos-carousel-container').on('afterChange', function(event, slick, currentSlide) {
                var currentNum = (currentSlide + 1).toString().padStart(2, '0');
                $('.luos-current-slide').text(currentNum);
            });

            // 3. Accordion JS
            $('.luos-faq-question').on('click', function() {
                var $item = $(this).closest('.luos-faq-item');
                var $answer = $item.find('.luos-faq-answer');

                if ($item.hasClass('active')) {
                    $item.removeClass('active');
                    $answer.css('max-height', 0);
                } else {
                    // Close others
                    $('.luos-faq-item').removeClass('active');
                    $('.luos-faq-answer').css('max-height', 0);
                    
                    // Open this one
                    $item.addClass('active');
                    $answer.css('max-height', $answer[0].scrollHeight + 'px');
                }
            });

            // Set initial open FAQ height
            $('.luos-faq-item.active .luos-faq-answer').css('max-height', $('.luos-faq-item.active .luos-faq-answer')[0].scrollHeight + 'px');

            // 4. Navbar Scroll JS
            $(window).on('scroll', function() {
                if ($(this).scrollTop() > 50) {
                    $('.luos-header-section').addClass('scrolled');
                } else {
                    $('.luos-header-section').removeClass('scrolled');
                }
            });

            // 5. Reset System Tabs JS
            $('.luos-phase-tab').on('click', function() {
                var phase = $(this).data('phase');
                
                $('.luos-phase-tab').removeClass('active');
                $(this).addClass('active');
                
                $('.luos-phase-content').removeClass('active');
                $('[data-phase-content="' + phase + '"]').addClass('active');
            });

            // 6. Mobile Menu Toggle JS
            $('#luosMobileToggle').on('click', function() {
                $('#luosMobileMenu').addClass('active');
                $('#luosMobileOverlay').addClass('active');
            });
            $('#luosMobileClose, #luosMobileOverlay').on('click', function() {
                $('#luosMobileMenu').removeClass('active');
                $('#luosMobileOverlay').removeClass('active');
            });
            $('.luos-mobile-link').on('click', function() {
                $('#luosMobileMenu').removeClass('active');
                $('#luosMobileOverlay').removeClass('active');
            });

            // 7. Assessment Widget JS
            var currentStep = 1;
            var totalSteps = 3;

            function updateAssessmentStep() {
                // Hide all steps
                $('.luos-assessment-step').removeClass('active');
                // Show current step
                $('[data-step="' + currentStep + '"].luos-assessment-step').addClass('active');

                // Update progress dots
                $('.luos-progress-dot').removeClass('active completed');
                $('.luos-progress-line').removeClass('active');
                
                for(var i = 1; i <= totalSteps; i++) {
                    if(i < currentStep) {
                        $('.luos-progress-dot[data-step="' + i + '"]').addClass('completed');
                        $('.luos-progress-line[data-line="' + i + '"]').addClass('active');
                    } else if(i === currentStep) {
                        $('.luos-progress-dot[data-step="' + i + '"]').addClass('active');
                    }
                }

                // Toggle buttons
                if(currentStep === 1) {
                    $('#luosAssessmentBack').addClass('hidden');
                } else {
                    $('#luosAssessmentBack').removeClass('hidden');
                }

                if(currentStep === totalSteps) {
                    $('#luosAssessmentNext').hide();
                    // Check if all questions are answered to show calculate
                    checkCalculateVisibility();
                } else {
                    $('#luosAssessmentNext').show();
                    $('#luosCalculateBaseline').removeClass('visible');
                }
            }

            function checkCalculateVisibility() {
                var allAnswered = true;
                for(var i=1; i<=totalSteps; i++) {
                    if(!$('input[name="q' + i + '"]').is(':checked')) {
                        allAnswered = false;
                    }
                }
                if(allAnswered) {
                    $('#luosCalculateBaseline').addClass('visible');
                } else {
                    $('#luosCalculateBaseline').removeClass('visible');
                }
            }

            // Handle option selection
            $(document).on('click', '.luos-assessment-option', function() {
                $(this).find('input').prop('checked', true);
                $(this).siblings('.luos-assessment-option').removeClass('selected');
                $(this).addClass('selected');
                
                // Auto-advance slightly delayed for UX
                setTimeout(function() {
                    if(currentStep < totalSteps) {
                        currentStep++;
                        updateAssessmentStep();
                    } else {
                        checkCalculateVisibility();
                    }
                }, 350);
            });

            $('#luosAssessmentNext').on('click', function() {
                // Validate current step
                if(!$('input[name="q' + currentStep + '"]').is(':checked')) {
                    // Simple visual feedback could be added here
                    return;
                }
                if(currentStep < totalSteps) {
                    currentStep++;
                    updateAssessmentStep();
                }
            });

            $('#luosAssessmentBack').on('click', function() {
                if(currentStep > 1) {
                    currentStep--;
                    updateAssessmentStep();
                }
            });

            // Calculate and Show Modal
            $('#luosCalculateBaseline').on('click', function(e) {
                e.preventDefault();
                var score = 0;
                for(var i=1; i<=totalSteps; i++) {
                    score += parseInt($('input[name="q' + i + '"]:checked').val());
                }

                var title, desc, rec;
                
                if(score >= 3 && score <= 4) {
                    title = "Coherent Baseline";
                    desc = "Your autonomic nervous system is operating within a highly coherent range. Sympathetic and parasympathetic branches appear balanced, and your cellular baseline is stable.";
                    rec = "The 78-Day Virtual Reset — for optimization, peak performance, and sustained biological coherence.";
                } else if(score >= 5 && score <= 7) {
                    title = "Mild Dysregulation";
                    desc = "There are signs of mild sympathetic overdrive and autonomic inflexibility. Your system is compensating, but requires targeted regulation to prevent chronic depletion.";
                    rec = "The Biological Baseline Assessment — to identify specific autonomic gaps and design a targeted protocol.";
                } else {
                    title = "High Sympathetic Load";
                    desc = "Your system is exhibiting significant signs of chronic survival mode, sympathetic dominance, and cellular fatigue. Deep regulatory intervention is required.";
                    rec = "Executive Private Advisory — for intensive, medically supervised biological stabilization and reset.";
                }

                $('#luosModalTitle').text(title);
                $('#luosModalScore').html(score + '<span>/9</span>');
                $('#luosModalDesc').text(desc);
                $('#luosModalRec').text(rec);
                
                $('#luosAssessmentModal').addClass('active');
            });

            // Close Modal
            $('#luosModalClose').on('click', function() {
                $('#luosAssessmentModal').removeClass('active');
            });
            $(document).on('click', function(e) {
                if($(e.target).hasClass('luos-modal-overlay')) {
                    $('#luosAssessmentModal').removeClass('active');
                }
            });

            // 8. Lab Metric Circle Animation
            function animateMetricCircles() {
                $('.luos-metric-circle-fg').each(function() {
                    var $this = $(this);
                    var target = parseInt($this.data('target'));
                    var circumference = 502.4; // 2 * PI * 80
                    var offset = circumference - (circumference * target / 100);
                    $this.css('stroke-dashoffset', offset);
                });
            }

            // Trigger circle animation when lab section is in view
            var labSectionObserver = new IntersectionObserver(function(entries) {
                entries.forEach(function(entry) {
                    if (entry.isIntersecting) {
                        animateMetricCircles();
                        labSectionObserver.unobserve(entry.target);
                    }
                });
            }, { threshold: 0.3 });

            var labSection = document.getElementById('lab-proof');
            if(labSection) {
                labSectionObserver.observe(labSection);
            }

            // Smooth scroll for anchor links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    var href = this.getAttribute('href');
                    if(href.length > 1 && document.querySelector(href)) {
                        e.preventDefault();
                        document.querySelector(href).scrollIntoView({
                            behavior: 'smooth',
                            block: 'start'
                        });
                    }
                });
            });

        });