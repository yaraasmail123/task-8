
const quotes = [
    {
        quote: "Do not take life too seriously. You will not get out alive.",
        author: "Elbert Hubbard"
    },
    {
        quote: "It's not what happens to you, but how you react to it that matters.",
        author: "Epictetus"
    },
    {
        quote: "The only way to do great work is to love what you do.",
        author: "Steve Jobs"
    },
    {
        quote: "In the middle of every difficulty lies opportunity.",
        author: "Albert Einstein"
    },
    {
        quote: "Life is what happens when you're busy making other plans.",
        author: "John Lennon"
    }
];



function generateQuote() {
    const randomIndex = Math.floor(Math.random() * quotes.length);
    const selectedQuote = quotes[randomIndex];

   
    document.getElementById("quoteOutput").textContent = `${selectedQuote.quote}`;

    document.getElementById("authorOutput").textContent = `-- ${selectedQuote.author}`;
}