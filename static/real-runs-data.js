const REAL_RUNS = [
  {
    "id": 1,
    "label": "Pick and place",
    "title": "Pick and place with a spoken preview",
    "caption": "“Put the cup into the basket.” DuoRUA announces what it will pick up and where it will place it, then completes the task."
  },
  {
    "id": 2,
    "label": "Change the object",
    "title": "Change the object before grasp",
    "caption": "“Wait, the tomato instead.” The person changes the target after hearing the cup announced. DuoRUA picks up the tomato and places it in the basket."
  },
  {
    "id": 3,
    "label": "The other object",
    "title": "Refer to the other object",
    "caption": "“No, the other one.” Given red and yellow as candidates, DuoRUA announces red. It interprets the reply as yellow and places the yellow block on the plate."
  },
  {
    "id": 5,
    "label": "Change the destination",
    "title": "Change the destination before release",
    "caption": "“Wait, put it on the plate instead.” DuoRUA is carrying the tomato toward the basket. It updates the destination and places the tomato on the plate."
  },
  {
    "id": 4,
    "label": "The other destination",
    "title": "Refer to the other destination",
    "caption": "“No, the other one.” Given the basket and plate as destinations, DuoRUA announces the basket. It interprets the same reply as a change of destination and places the tomato on the plate."
  },
  {
    "id": 6,
    "label": "Put it back",
    "title": "Return the item in hand",
    "caption": "“Wait, not the tomato sauce. Put it back.” DuoRUA already holds the can. It cancels the delivery and returns the can to its original position."
  },
  {
    "id": 7,
    "label": "Change the next step",
    "title": "Edit the next step while carrying",
    "caption": "“Actually, the green block next.” While DuoRUA carries the red block, the person changes the second step. It places red on the plate, then follows with green."
  },
  {
    "id": 8,
    "label": "Change the top block",
    "title": "Change the top block during stacking",
    "caption": "“Actually, the green block next.” The person changes the top block from yellow to green. After a second cue, “the green block,” DuoRUA locates it and completes the blue–red–green stack."
  },
  {
    "id": 9,
    "label": "Slow, pause, resume",
    "title": "Control the pace and pause",
    "caption": "“Take it slow.” “Hold on.” “Go ahead.” DuoRUA slows down, pauses with the red block in hand, and resumes placing it on the plate when asked."
  },
  {
    "id": 10,
    "label": "An aside",
    "title": "Recognize speech directed at someone else",
    "caption": "“Ben, did you buy milk?” DuoRUA recognizes that the question is directed at someone else. It keeps the original goal and places the tomato on the plate."
  }
];
