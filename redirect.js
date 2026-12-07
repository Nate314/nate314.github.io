// Every old nate314.github.io/<repo>/... address lands here once that repo's own Pages is off:
// GitHub serves this site's 404.html for any path it cannot match. Keep this table in step with
// main/sites.tf in Nate314/nathangawith-infra.
const MOVED = { // path after /<repo> is kept
  "site": "https://nathangawith.com",
  "react-games": "https://games.nathangawith.com",
  "multiplayer-tabletop-games": "https://multiplayer-tabletop-games.nathangawith.com",
  "simplegamerenders": "https://simplegamerenders.nathangawith.com",
  "old-java-applications": "https://old-java-applications.nathangawith.com",
  "ezpoll": "https://ezpoll.nathangawith.com",
};
const RETIRED = { // path is dropped
  "card-games": "https://multiplayer-tabletop-games.nathangawith.com/",
};

function target(path, search = "", hash = "") {
  const [, first = "", ...rest] = path.split("/");
  const repo = first.toLowerCase(); // GitHub matches repo names in Pages paths without case
  if (repo in RETIRED) return RETIRED[repo];
  if (repo in MOVED) return MOVED[repo] + "/" + rest.join("/") + search + hash;
  return "https://nathangawith.com" + path + search + hash; // old nate314.github.io/<route> links went to the site
}

if (typeof module !== "undefined") module.exports = target;
else location.replace(target(location.pathname, location.search, location.hash));
