// Client helpers for the WordQuest API.
// Parses JSON responses from the local API server on port 4000.
// Fetch the classic and story boards and check a guessed word
// against the server.
// Word checks are sent as JSON in a POST request.

export const fetchBoard = async () => {
  const response = await fetch('http://localhost:4000/api/boards');
  const data = await response.json();
  return data;
};

export const fetchStoryBoard = async () => {
  const response = await fetch('http://localhost:4000/api/story');
  const data = await response.json();
  return data;
};

export const checkWord = async (word) => {
  const response = await fetch('http://localhost:4000/api/check-word', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ word }),
  });
  const data = await response.json();
  return data;
};