/**
 * Accordion Fix for FAQ and Medicine Sections
 * Handles accordion functionality for sections that were built with Webflow
 * but exported without the Webflow.js interaction system
 */

(function($) {
    'use strict';

    // Configuration
    const ACCORDION_CONFIG = {
        faq: {
            trigger: '.accordion-item-trigger',
            container: '.accordion-text-container',
            icon: '.trigger-line.vertical',
            animationDuration: 400,
            easingFunction: 'swing'
        },
        medicine: {
            trigger: '.accordion-item-trigger-2',
            container: '.accordion-text-container-2',
            icon: '.trigger-line.vertical',
            animationDuration: 400,
            easingFunction: 'swing'
        }
    };

    /**
     * Initialize accordion functionality for a specific type
     * @param {Object} config - Configuration object with selectors
     */
    function initAccordion(config) {
        const triggers = $(config.trigger);

        if (triggers.length === 0) {
            console.warn('Accordion triggers not found:', config.trigger);
            return;
        }

        console.log(`Initializing ${triggers.length} accordion items for ${config.trigger}`);

        triggers.each(function() {
            const $trigger = $(this);
            const $container = $trigger.next(config.container);
            const $icon = $trigger.find(config.icon);

            // Set initial ARIA attributes
            $trigger.attr({
                'aria-expanded': 'false',
                'role': 'button',
                'tabindex': '0'
            });

            // Ensure container is initially hidden
            $container.css({
                'height': '0px',
                'overflow': 'hidden'
            });

            // Add click handler
            $trigger.on('click', function(e) {
                e.preventDefault();
                toggleAccordion($trigger, $container, $icon, config);
            });

            // Add keyboard support (Enter and Space)
            $trigger.on('keydown', function(e) {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    toggleAccordion($trigger, $container, $icon, config);
                }
            });
        });
    }

    /**
     * Toggle accordion open/closed state
     * @param {jQuery} $trigger - The trigger element
     * @param {jQuery} $container - The content container
     * @param {jQuery} $icon - The icon element to rotate
     * @param {Object} config - Configuration object
     */
    function toggleAccordion($trigger, $container, $icon, config) {
        const isExpanded = $trigger.attr('aria-expanded') === 'true';

        if (isExpanded) {
            // Close accordion
            $container.stop().animate({
                height: '0px'
            }, config.animationDuration, config.easingFunction, function() {
                $container.css('overflow', 'hidden');
            });

            // Rotate icon back to plus (vertical line visible)
            $icon.css({
                'transform': 'translate3d(0px, 0px, 0px) scale3d(1, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)',
                'transform-style': 'preserve-3d'
            });

            $trigger.attr('aria-expanded', 'false');
        } else {
            // Open accordion
            // First, get the natural height of the content
            const currentHeight = $container.height();
            $container.css({
                'height': 'auto',
                'overflow': 'visible'
            });
            const autoHeight = $container.height();
            $container.css({
                'height': currentHeight + 'px',
                'overflow': 'hidden'
            });

            // Animate to auto height
            $container.stop().animate({
                height: autoHeight + 'px'
            }, config.animationDuration, config.easingFunction, function() {
                // After animation, set to auto to allow dynamic content
                $container.css({
                    'height': 'auto',
                    'overflow': 'visible'
                });
            });

            // Rotate icon to minus (hide vertical line by rotating 90deg)
            $icon.css({
                'transform': 'translate3d(0px, 0px, 0px) scale3d(0, 1, 1) rotateX(0deg) rotateY(0deg) rotateZ(0deg) skew(0deg, 0deg)',
                'transform-style': 'preserve-3d',
                'transition': 'transform 0.3s ease'
            });

            $trigger.attr('aria-expanded', 'true');
        }
    }

    /**
     * Initialize all accordions
     */
    function initAllAccordions() {
        console.log('Accordion Fix: Initializing all accordions...');

        // Initialize FAQ accordions
        initAccordion(ACCORDION_CONFIG.faq);

        // Initialize medicine section accordions
        // Wait a bit for Slick slider to finish initialization
        setTimeout(function() {
            initAccordion(ACCORDION_CONFIG.medicine);
        }, 500);
    }

    /**
     * Support for hash-based accordion opening
     * (existing functionality in the page)
     */
    function handleHashBasedOpening() {
        const hash = window.location.hash;
        if (hash) {
            console.log('Accordion Fix: Hash detected:', hash);
            const $target = $(hash);
            if ($target.length && $target.hasClass('accordion-item-trigger')) {
                setTimeout(function() {
                    $target.trigger('click');
                }, 600);
            }
        }
    }

    // Initialize when DOM is ready
    $(document).ready(function() {
        initAllAccordions();
    });

    // Also handle hash-based opening after page load
    $(window).on('load', function() {
        handleHashBasedOpening();
    });

    // Re-initialize medicine accordions when Slick slider changes
    // (in case the slider creates new DOM elements)
    $(document).on('init afterChange', '#cms-slider', function() {
        setTimeout(function() {
            initAccordion(ACCORDION_CONFIG.medicine);
        }, 100);
    });

    console.log('Accordion Fix: Script loaded successfully');

})(jQuery);
