const data = require('unicode-emoji-json')

// ignores case, accents and punctuation; # and * tell the keycaps apart
const normalize = name =>
  name
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9#*]+/g, ' ')
    .trim()

// The first keyword of each emoji is its name, either as in unicode-emoji-json, or its slug.
function hasCurrentName(emoji, [first]) {
  const {name, slug} = data[emoji]
  return first === slug || normalize(first) === normalize(name)
}

// Puts the current name first. The old one stays as a keyword, unless it is a cut off slug, e.g. "keycap_".
function withCurrentName(emoji, keywords) {
  const {name} = data[emoji]
  return [name, ...keywords.filter(keyword => keyword !== name && !keyword.endsWith('_'))]
}

module.exports = {hasCurrentName, withCurrentName}
