var params = {
    appName: "classic",
    width: window.innerWidth,
    height: 500,
    showToolBar: false,
    showMenuBar: false,
    showAlgebraInput: false,
    showResetIcon: true,
    filename: "./ggb/3.ggb",
    appletOnLoad: function(api) {
        var a = document.getElementById("a");
        var b = document.getElementById("b");
        var c = document.getElementById("c");

        a.addEventListener("input", function() {
            api.setValue("p", parseFloat(a.value));
        });

        b.addEventListener("input", function() {
            api.setValue("q", parseFloat(b.value));
        });

        c.addEventListener("input", function() {
            api.setValue("q", parseFloat(c.value));
        });
    }
}

    var applet = new GGBApplet(params, true);
    window.addEventListener("load", function() {
    applet.inject("ggb");
});