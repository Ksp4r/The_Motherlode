const recipeData = {"title":"Pita Bread","version":"2.4.0","type":"Side","meal":["Side"],"style":["Greek"],"diet":["Vegetarian","Nut Free"],"hero":[],"keyword":["Simple","Fast"]}

//Version 2.4.0






h = new header(`Pita Bread`,`Side`);
	h.add('The reason we call this our "famous" pita bread is that this is the recipe that is most often requested by our friends. This bread basically goes with every single savoury recipe in this book.');

i = new info('Prep Time','8 min');

i = new info('Cook Time','4 min');

i = new serving('Yield', 12, 'Pitas');

i = new info('Derivative','Some Greek Book');

i = new ingredient('');
	i.add(500, 'g self-raising flour','plus extra for dusting');
	i.add(500, 'g plain Greek yoghurt');
	i.add(1, ' tbsp baking powder');
	i.add(1, ' tbsp salt');
	i.add('extra-virgin olive oil spray');

m = new method('');
	m.add('Place the flour, yoghurt, baking powder and salt in a large bowl and mix with a wooden spoon until a dough forms. Add a little water if the mixture seems too dry, or more flour if the mixture seems too wet.');
	m.add('Tip the dough onto a clean work surface and dust it with a little extra flour. Knead the dough for 1 minute, then divide into 10 equal portions.');
	m.add('Dust a rolling pin with flour and roll the pieces of dough into small circles.<note-ref>~14cm diameter');
	m.add('Place a frying pan over medium heat, spray the pan with olive oil, place the pita in the pan and spray the pita. Cook for 2 minutes on each side, or until lightly chargrilled, and serve hot.<note-ref>Repeat this process for every pita bread. ');

n = new notes();
	n.add('This bread tastes even better the next day. Reheat in the oven or fry over medium heat for a couple of minutes.');


