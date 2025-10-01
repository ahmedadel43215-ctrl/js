var quotes = [
    {
        text: "“A room without books is like a body without a soul.”",
        author: "--Marcus Tullius Cicero"
    },

    {
        text: "”You only live once, but if you do it right, once is enough.”",
        author: "--Mae West"
    },

    {
        text: "“Be the change that you wish to see in the world.”",
        author: "--Mahatma Gandhi"
    },

    {
        text: "“Be yourself; everyone else is already taken.”",
        author: "--Oscar Wilde"
    },

    {
        text: "“So many books, so little time.”",
        author: "--Frank Zappa"
    },

];

function newQuote() {

    var x = Math.floor(Math.random() * quotes.length);
    document.getElementById("random quote").innerText = quotes[x].text;
    document.getElementById("hh").innerText = quotes[x].author;
    
}