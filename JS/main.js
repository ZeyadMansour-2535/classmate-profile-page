function goBack() {

    if (mediaToken()) {

        window.location.href = "memories-list.html";
        return;

    }


    if (document.referrer) {

        window.history.back();

    } else {

        window.location.href = "index.html";

    }

}


function isAuthenticated() {

    return Boolean(mediaToken());

}


document.addEventListener("click", event => {

    const button =
        event.target.closest("[data-url]");

    if (!button) {
        return;
    }

    const url = button.dataset.url;

    if (button.dataset.newTab === "true") {

        window.open(url, "_blank", "noopener,noreferrer");
        return;

    }

    window.location.href = url;

});
