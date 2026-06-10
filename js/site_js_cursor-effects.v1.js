document.addEventListener('DOMContentLoaded', function () {
  let cursor = document.querySelector('.cursor');

  document.addEventListener('mousemove', function (e) {
    if (!cursor) return;
    cursor.style.left = e.pageX + 'px';
    cursor.style.top = e.pageY + 'px';
  });

  document.onmousemove = function (e) {
    document.onclick = function () {
      let circle = document.createElement('div');
      circle.classList.add('click');
      circle.style.left = e.pageX + 'px';
      circle.style.top = e.pageY + 'px';
      document.body.appendChild(circle);

      setTimeout(function () {
        circle.remove();
      }, 1000);
    };
  };
});
