fetch('/wrapper.html')
            .then((response) => {
                return response.text();
            })
            .then((html) => {
                const doc = new DOMParser().parseFromString(html, "text/html");
                document.head.appendChild(doc.head);
                document.body.appendChild(doc.body);
                ogContent = document.getElementById("content");
                contentHolder = document.getElementById("mainContent");

                contentHolder.appendChild(ogContent);
            });

document.getElementById("jsWarn").remove();
