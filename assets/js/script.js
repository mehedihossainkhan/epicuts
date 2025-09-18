(function ($) {

    'use strict';

    /*-------------------------------------------
        Sticky Header
    --------------------------------------------- */

    let win = $(window);
    let sticky_id = $(".header-area");
    win.on('scroll', function () {
        let scroll = win.scrollTop();
        if (scroll < 245) {
            sticky_id.removeClass("sticky-header");
        } else {
            sticky_id.addClass("sticky-header");
        }
    });

    /*------------------------------------
        Data-Background
    --------------------------------------*/
    $("[data-background]").each(function () {
        $(this).css("background-image", "url(" + $(this).attr("data-background") + ")")
    });

    $("[data-bg-color]").each(function () {
        $(this).css("background", $(this).attr("data-bg-color"))
    });

    $(".open-mobile-menu > a").on("click", function (e) {
        e.preventDefault();
        $(".slide-bar").toggleClass("show");
        $("body").addClass("on-side");
        $('.body-overlay').addClass('active');
        $(this).addClass('active');
    });

    $(".close-mobile-menu > a").on("click", function (e) {
        e.preventDefault();
        $(".slide-bar").removeClass("show");
        $("body").removeClass("on-side");
        $('.body-overlay').removeClass('active');
        $('.open-mobile-menu > a').removeClass('active');
    });

    $('.body-overlay').on('click', function () {
        $(this).removeClass('active');
        $(".slide-bar").removeClass("show");
        $("body").removeClass("on-side");
        $('.open-mobile-menu > a').removeClass('active');
    });


})(jQuery);

function playVideo(videoId) {
    const video = document.getElementById(videoId);
    const coverImage = video.previousElementSibling; // Get the cover image

    // Hide all cover images and stop other videos
    const allVideos = document.querySelectorAll('.video');
    const allCoverImages = document.querySelectorAll('.cover-image');

    allVideos.forEach(v => {
        if (!v.paused) {
            v.pause();
            v.currentTime = 0; // Reset video
            v.style.display = 'none';
        }
    });

    allCoverImages.forEach(img => {
        img.style.display = 'block'; // Show all cover images
    });

    // Now play the selected video
    if (video.paused) {
        coverImage.style.display = 'none'; // Hide the cover image
        video.style.display = 'block'; // Show the video
        video.play(); // Play the video
    }
}


const slider = document.querySelector('.brand-logo-slider');
const logos = document.querySelectorAll('.brand-logo');

let index = 0;

function slide() {
    index = (index + 1) % logos.length; // Loop index
    const offset = index * -150; // Adjust according to logo width
    slider.style.transform = `translateX(${offset}px)`;
}

setInterval(slide, 300); // Adjust interval timing as needed

