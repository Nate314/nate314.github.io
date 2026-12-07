// node redirect.test.js
const assert = require("node:assert");
const target = require("./redirect.js");
const cases = [
  ["/", "https://nathangawith.com/"],
  ["/site/", "https://nathangawith.com/"],
  ["/site/applications", "https://nathangawith.com/applications"],
  ["/react-games", "https://games.nathangawith.com/"],
  ["/react-games/snake/", "https://games.nathangawith.com/snake/"],
  ["/old-java-applications/Minesweeper/", "https://old-java-applications.nathangawith.com/Minesweeper/"],
  ["/Old-Java-Applications/NathaNOS/", "https://old-java-applications.nathangawith.com/NathaNOS/"],
  ["/multiplayer-tabletop-games/", "https://multiplayer-tabletop-games.nathangawith.com/"],
  ["/simplegamerenders/tictactoe/", "https://simplegamerenders.nathangawith.com/tictactoe/"],
  ["/card-games/anything", "https://multiplayer-tabletop-games.nathangawith.com/"],
  ["/EZPoll/", "https://ezpoll.nathangawith.com/"],
  ["/EZPoll/some-session-guid", "https://ezpoll.nathangawith.com/some-session-guid"],
  ["/home", "https://nathangawith.com/home"],
];
for (const [path, want] of cases) assert.strictEqual(target(path), want, path);
assert.strictEqual(target("/react-games/snake/", "?a=1", "#top"), "https://games.nathangawith.com/snake/?a=1#top");
console.log(`ok: ${cases.length + 1} cases`);
