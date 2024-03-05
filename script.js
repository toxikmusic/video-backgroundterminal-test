    $('#btn1').click(function (e) {
        e.stopPropagation();
        $('#hidden').show();
        $('#logo').hide();
    });
    $('#btn2').click(function (e) {
        e.stopPropagation();
        $('#logo').show();
        $('#hidden').hide();
    });
    $('#imageBtn').click(function() {
        $('#hidden').attr('src', '../logo.jpeg');
    });
    $('body').click(function () {
        $('#hidden,#logo').hide();
    });