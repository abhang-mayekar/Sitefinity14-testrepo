var element =  document.getElementsByClassName('viewmore_wrapper');
  if (typeof(element) != 'undefined' && element != null)
  {
    $(document).ready(function () {
    $('.moreless_button').click(function () {
      const $this = $(this);
      const $wrapper = $this.closest('.viewmore_wrapper');
      const $moreText = $wrapper.find('.moretext');

      $moreText.slideToggle();

      if ($this.text().trim().toLowerCase() === "view more") {
        $this.text("view less");
      } else {
        $this.text("view more");
      }
    });
  });
}