

const pages = [

    // HOME

    {
        title: "Home",
        url: "main.html",
        keywords: "comethye greek mythology olympians gods goddesses mythology"
    },


    // MAJOR OLYMPIANS

    {
        title: "Aphrodite",
        url: "Major-olympiads/Aphrodite.html",
        keywords: "love beauty desire passion romance sexuality goddess olympian"
    },
    
    {
        title: "Apollo",
        url: "Major-olympiads/Apollo.html",
        keywords: "sun light music poetry prophecy archery healing arts god olympian"
    },

    {
        title: "Ares",
        url: "Major-olympiads/Ares.html",
        keywords: "war violence bloodshed battle courage conflict god olympian"
    },

    {
        title: "Artemis",
        url: "Major-olympiads/Artemis.html",
        keywords: "hunt wilderness moon animals virginity archery goddess olympian"
    },

    {
        title: "Athena",
        url: "Major-olympiads/Athena.html",
        keywords: "wisdom warfare strategy intelligence crafts weaving goddess olympian"
    },

    {
        title: "Demeter",
        url: "Major-olympiads/Demeter.html",
        keywords: "agriculture harvest fertility farming crops seasons goddess olympian"
    },

    {
        title: "Dionysis",
        url: "Major-olympiads/Dionysis.html",
        keywords: "wine theatre madness celebration ecstasy vegetation god olympian dionysus"
    },

    {
        title: "Hephaestus",
        url: "Major-olympiads/Hephaestus.html",
        keywords: "fire blacksmith metalworking craftsmanship invention forge god olympian"
    },

    {
        title: "Hera",
        url: "Major-olympiads/Hera.html",
        keywords: "marriage family queenship childbirth women goddess olympian"
    },

    {
        title: "Hermes",
        url: "Major-olympiads/Hermes.html",
        keywords: "messenger travel trade thieves commerce communication speed god olympian"
    },

    {
        title: "Poseidon",
        url: "Major-olympiads/Poseidon.html",
        keywords: "sea ocean earthquakes horses storms water god olympian"
    },

    {
        title: "Zeus",
        url: "Major-olympiads/Zeus.html",
        keywords: "sky thunder lightning kingship leadership lightning bolt god olympian"
    },


    // MINOR OLYMPIANS

    {
        title: "Asclepius",
        url: "Minor-olympiads/Ascelpius.html",
        keywords: "medicine healing doctors health physician minor deity"
    },

    {
        title: "Charites",
        url: "Minor-olympiads/Charites.html",
        keywords: "graces beauty charm joy elegance minor goddesses"
    },

    {
        title: "Eros",
        url: "Minor-olympiads/Eros.html",
        keywords: "love attraction desire passion cupid minor god"
    },

    {
        title: "Hypnos",
        url: "Minor-olympiads/Hypnos.html",
        keywords: "sleep dreams rest slumber night minor god"
    },

    {
        title: "Muses",
        url: "Minor-olympiads/Muses.html",
        keywords: "arts inspiration poetry music literature dance creativity knowledge goddesses"
    },


    // INTERACTIVES

    {
        title: "Divine Constellation",
        url: "Interactives/Divineconstellation.html",
        keywords: "constellation constellations stars astronomy zodiac celestial sky space mythology"
    },

    {
        title: "Hypotheticals",
        url: "Interactives/Hypotheticals.html",
        keywords: "interactive hypothetical scenarios questions activities decisions mythology"
    },


    // FURTHER RESOURCES

    {
        title: "Further Resources",
        url: "Further-resources/resources.html",
        keywords: "resources references bibliography sources books websites information mythology research"
    }

];



/* GET SEARCH QUERY */

const params = new URLSearchParams(window.location.search);

const query = params.get("q") || "";

const searchTerms = query
    .toLowerCase()
    .trim()
    .split(/\s+/)
    .filter(Boolean);



/* GET PAGE ELEMENTS */

const resultsContainer =
    document.getElementById("results-container");

const resultCount =
    document.getElementById("result-count");

const searchInput =
    document.getElementById("searchInput");



/*  DISPLAY QUERY*/

if (searchInput) {
    searchInput.value = query;
}



/*  REMOVE HTML AND NORMALISE TEXT */

function normaliseText(text) {

    return text
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^\w\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();

}


/*EXTRACT CONTENT FROM HTML PAGES*/

function extractPageContent(documentPage) {

    // Remove elements that should not be searched.

    documentPage.querySelectorAll(
        "script, style, noscript, svg, iframe, template"
    ).forEach(element => element.remove());


    // Extract page title.

    const title =
        documentPage.querySelector("title")?.textContent || "";


    // Extract headings.

    const headings = Array.from(
        documentPage.querySelectorAll("h1, h2, h3, h4, h5, h6")
    ).map(element => element.innerText).join(" ");


    // Extract paragraphs.

    const paragraphs = Array.from(
        documentPage.querySelectorAll("p")
    ).map(element => element.innerText).join(" ");


    // Extract lists.

    const lists = Array.from(
        documentPage.querySelectorAll("li")
    ).map(element => element.innerText).join(" ");


    // Extract links.

    const links = Array.from(
        documentPage.querySelectorAll("a")
    ).map(element => element.innerText).join(" ");


    // Extract image descriptions.

    const images = Array.from(
        documentPage.querySelectorAll("img")
    ).map(element =>
        element.alt + " " + element.title
    ).join(" ");


    // Extract other visible page text.

    const bodyText =
        documentPage.body?.innerText || "";


    return {
        title,
        headings,
        paragraphs,
        lists,
        links,
        images,
        bodyText
    };

}



/* CALCULATE SEARCH RELEVANCE*/

function calculateScore(queryTerms, pageData, keywords) {

    let score = 0;

    const title = normaliseText(pageData.title);

    const headings = normaliseText(pageData.headings);

    const content = normaliseText(
        pageData.bodyText +
        " " +
        pageData.links +
        " " +
        pageData.images
    );

    const keywordText = normaliseText(keywords);

    queryTerms.forEach(term => {

        // Exact title match.

        if (title === term) {
            score += 20;
        }

        // Title contains search term.

        else if (title.includes(term)) {
            score += 12;
        }

        // Heading match.

        if (headings.includes(term)) {
            score += 8;
        }

        // Keyword match.

        if (keywordText.includes(term)) {
            score += 5;
        }

        // General content match.

        if (content.includes(term)) {
            score += 2;
        }

    });


    // Reward exact phrase matches.

    const fullQuery = normaliseText(query);

    if (fullQuery && title.includes(fullQuery)) {
        score += 15;
    }

    if (fullQuery && content.includes(fullQuery)) {
        score += 8;
    }

    return score;

}



/* CONTENT PREVIEW*/

function createSnippet(text, terms) {

    const normalised = normaliseText(text);

    let position = -1;

    for (const term of terms) {

        position = normalised.indexOf(term);

        if (position !== -1) {
            break;
        }

    }

    if (position === -1) {

        return text.substring(0, 180) + "...";

    }

    const start = Math.max(0, position - 70);

    const end = Math.min(
        text.length,
        start + 200
    );

    let snippet = text.substring(start, end);

    if (start > 0) {
        snippet = "..." + snippet;
    }

    if (end < text.length) {
        snippet += "...";
    }

    return snippet;

}



/* SEARCH WEBSITE*/

async function searchWebsite() {

    if (!resultsContainer || !resultCount) {
        return;
    }

    if (searchTerms.length === 0) {

        resultsContainer.textContent =
            "Please enter something to search for.";

        resultCount.textContent = "";

        return;

    }


    resultsContainer.textContent =
        "Searching ComethYe...";

    resultCount.textContent = "";


    // Fetch all pages simultaneously.

    const pageResults = await Promise.all(

        pages.map(async page => {

            try {

                const response = await fetch(page.url);

                if (!response.ok) {

                    console.warn(
                        "Page unavailable:",
                        page.url
                    );

                    return null;

                }


                const html = await response.text();

                const parser = new DOMParser();

                const documentPage =
                    parser.parseFromString(html, "text/html");


                // remove all searchable content.

                const pageData =
                    extractPageContent(documentPage);


                // Combine text and keywords.

                const searchableText = normaliseText(

                    pageData.title + " " +
                    pageData.headings + " " +
                    pageData.paragraphs + " " +
                    pageData.lists + " " +
                    pageData.links + " " +
                    pageData.images + " " +
                    pageData.bodyText + " " +
                    (page.keywords || "")

                );


                // Find matching search terms.

                const matchedTerms = searchTerms.filter(term =>

                    searchableText.includes(
                        normaliseText(term)
                    )

                );


                // Require every search term to match.

                if (matchedTerms.length !== searchTerms.length) {
                    return null;
                }


                // Calculate relevance.

                const score = calculateScore(
                    searchTerms,
                    pageData,
                    page.keywords || ""
                );


                // Generate preview.

                const snippet = createSnippet(
                    pageData.bodyText,
                    searchTerms
                );


                return {

                    title: page.title,
                    url: page.url,
                    snippet: snippet,
                    score: score

                };


            } catch (error) {

                console.error(
                    "Search error:",
                    page.url,
                    error
                );
                return null;
            }
        })
    );

    // Remove unavailable pages.
    const results = pageResults
        .filter(result => result !== null)
        .sort((a, b) => b.score - a.score);


    /* DISPLAY RESULTS*/
    resultsContainer.innerHTML = "";

    resultCount.textContent =
        results.length +
        (results.length === 1
            ? " result found"
            : " results found");


    /*NO RESULTS FOUND*/
    if (results.length === 0) {
        const message = document.createElement("p");
        message.textContent =
            "No results found for '" + query + "'.";
        resultsContainer.appendChild(message);
        return;
    }



    /*CREATE SEARCH RESULT CARDS */
    results.forEach(result => {
        const article = document.createElement("article");
        article.className = "search-result";


        // Result title.
        const heading = document.createElement("h2");
        const link = document.createElement("a");
        link.href = result.url;
        link.textContent = result.title;
        heading.appendChild(link);


        // Result description.
        const paragraph = document.createElement("p");
        paragraph.textContent = result.snippet;


        // Add elements.
        article.appendChild(heading);
        article.appendChild(paragraph);
        resultsContainer.appendChild(article);
    });
}
/*RUN SEARCH*/
searchWebsite();


/* going back*/
// Return to the previously visited page.
function goBack() {

    if (document.referrer &&
        new URL(document.referrer).origin === window.location.origin) {
        history.back();
    } else {
        window.location.href = "main.html";
    }
}
// Return directly to homepage.
function goHome() {
    window.location.href = "main.html";
}
