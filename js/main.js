var quotes = [{
    keyword: ' “I’ve learned that people will forget what you said ,people will forget what you did ,but people will never forget how you made them feel.”',
    author: '― Maya Angelou'
}, {
    keyword: '“Don’t walk in front of me… I may not follow<br> Don’ t walk behind me… I may not lead <br>Walk beside me… just be my friend” ',
    author: '― Albert Camus'
}, {
    keyword: '“Do not take life too seriously. You will not get out alive.” ',
    author: '― Elbert Hubbard'
}, {
    keyword: '“Be yourself; everyone else is already taken.” ',
    author: '― Oscar Wilde'
}, {
    keyword: '“Live as if you were to die tomorrow. Learn as if you were to live forever.” ',
    author: '― Mahatma Gandhi'
}]

var pre = []

function createQuote() {
    var cur = Math.floor(Math.random() * quotes.length);
    if (cur == pre.pop()) {
        pre.push(cur)
        return createQuote()
    }
    pre.push(cur)
    return document.getElementById('quote').innerHTML = `<p>${quotes[cur].keyword}</p><p class=" text-secondary fw-bold">${quotes[cur].author}</p>`
}


// ? another solu
// & difference in   -->quotes   -->return

// var quotes = [
//     ['“I’ve learned that people will forget what you said ,people will forget what you did ,but people will never forget how you made them feel.”', '― Maya Angelou'],
//     ['“Don’t walk in front of me… I may not follow<br> Don’ t walk behind me… I may not lead <br>Walk beside me… just be my friend”', '― Albert Camus'],
//     ['“Do not take life too seriously. You will not get out alive.”', '― Elbert Hubbard'],
//     ['“Be yourself; everyone else is already taken.”', '― Oscar Wilde'],
//     ['“Live as if you were to die tomorrow. Learn as if you were to live forever.”', '― Mahatma Gandhi'],
// ]

// var pre = []

// function createQuote() {
//     var cur = Math.floor(Math.random() * quotes.length);
//     if (cur == pre.pop()) {
//         pre.push(cur)
//         return createQuote()
//     }
//     pre.push(cur)
//     return document.getElementById('quote').innerHTML = `<p>${quotes[cur][0]}</p><p>${quotes[cur][1]}</p>`
// }