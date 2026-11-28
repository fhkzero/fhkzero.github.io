/** Sets up the optional Justified Gallery. */
if (!!$.prototype.justifiedGallery) {
  $('.article-gallery').justifiedGallery({rowHeight: 140, margins: 4, lastRow: 'justify'});
}

$(function() {
  var headerToggle = $('#header-menu-toggle');
  var headerLinks = $('#primary-nav');

  function setHeaderMenu(open, restoreFocus) {
    headerLinks.toggleClass('responsive', open);
    headerToggle.attr('aria-expanded', String(open));
    if (restoreFocus) headerToggle.trigger('focus');
  }

  headerToggle.on('click', function() {
    setHeaderMenu(headerToggle.attr('aria-expanded') !== 'true');
  });
  $('#header').on('keydown', function(event) {
    if (event.key === 'Escape' && headerToggle.attr('aria-expanded') === 'true') {
      event.preventDefault();
      setHeaderMenu(false, true);
    }
  });

  if (!$('.post').length) return;

  var menu = $('#post-menu');
  var nav = $('#post-menu > #nav');
  var menuIcons = $('#menu-icon, #menu-icon-tablet');

  function setPostMenu(open, restoreFocus) {
    menu.toggle(open);
    menuIcons.attr('aria-expanded', String(open)).toggleClass('active', open);
    if (restoreFocus) menuIcons.filter(':visible').first().trigger('focus');
  }

  setPostMenu($(document).width() >= 1440);
  menuIcons.on('click', function() { setPostMenu(!menu.is(':visible')); });
  $('#header-post').on('keydown', function(event) {
    if (event.key === 'Escape' && menu.is(':visible')) {
      event.preventDefault();
      setPostMenu(false, true);
    }
  });

  var footer = $('#footer-post');
  var mobilePanels = [
    {button: $('#post-menu-toggle-mobile'), panel: $('#nav-footer')},
    {button: $('#post-toc-toggle-mobile'), panel: $('#toc-footer')}
  ];

  function setMobilePanel(item, open, restoreFocus) {
    item.panel.toggle(open);
    item.button.attr('aria-expanded', String(open));
    if (restoreFocus) item.button.trigger('focus');
  }

  mobilePanels.forEach(function(item) {
    item.button.on('click', function() { setMobilePanel(item, !item.panel.is(':visible')); });
    item.panel.add(item.button).on('keydown', function(event) {
      if (event.key === 'Escape' && item.button.attr('aria-expanded') === 'true') {
        event.preventDefault();
        setMobilePanel(item, false, true);
      }
    });
    item.panel.find('a').on('click', function() { setMobilePanel(item, false); });
  });

  var lastScrollTop = 0;
  $(window).on('scroll', function() {
    var scrollTop = $(window).scrollTop();
    var topDistance = menu.offset().top;
    if (!nav.find(':focus').length) nav.toggle(topDistance < 100);

    // Do not hide a control that still owns keyboard focus.
    if (!$('#menu-icon').is(':visible') && !menuIcons.is(':focus')) {
      $('#menu-icon-tablet').toggle(topDistance < 100);
      $('#top-icon-tablet').toggle(topDistance >= 100);
    }

    if (footer.length) {
      footer.toggle(scrollTop <= lastScrollTop || footer.find(':focus').length > 0);
      lastScrollTop = scrollTop;
      mobilePanels.forEach(function(item) {
        if (!item.panel.find(':focus').length && !item.button.is(':focus')) {
          setMobilePanel(item, false);
        }
      });
      $('#actions-footer > #top').toggle(scrollTop >= 100);
    }
  });
});
