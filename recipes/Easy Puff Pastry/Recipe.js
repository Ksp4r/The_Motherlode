const recipeData = {"title":"Easy Puff Pastry","version":"2.3.1","type":"Method","meal":["Method"],"style":[],"diet":["Vegetarian"],"hero":[],"keyword":["Fast","Simple","Set & Forget","No Cooker"]}

//Version 2.3.1






h = new header(`Easy Puff Pastry`,`Method`);
	h.add('Want to learn how to make easy Puff Pastry? My Mum’s recipe is so fast, requires no folding, and yields amazing results!');

i = new info('Prep Time','20 min');

i = new info('Cook Time', '1 hr');

i = new serving('Yield', 500, 'g');

i = new info('Derivative','Gemma Stafford');

i = new ingredient();
	i.add(198, 'g butter','frozen, note 1');
	i.add(148, 'ml water','ice cold');
	i.add(1, ' tbsp lemon juice');
	i.add(325, 'g plain flour');
	i.add(1/6, ' tsp salt');

m = new method();
	m.add('In a jug, mix together the water and lemon juice and set aside.');
	m.add('In a large bowl, mix together the flour and salt. <note-ref>To yield great pastry, everything needs to be cold, so feel free to to put the bowl in the fridge to chill.</note-ref>');
	m.add('On the larger side of a grater, grate the frozen butter directly into the flour mix. Stir the butter into the flour. <note-ref>Frozen butter is the secret ingredient. The colder the butter, the flakier the pastry.</note-ref>');
	m.add('Add in the water and lemon juice mixture. <note-ref>Hold a little back just in case you don’t need it all.</note-ref> Bring your pastry together gently to form a ball. <note-ref>You want just enough water to bring the pastry together. Too much water will not yield a flakey dough.</note-ref>');
	m.add('When the dough comes together, wrap in cling film and place in the fridge for a minimum of 1 hour.');
	m.add('Use the pastry as required by the recipe you are making.');

n = new notes();
	n.add('Place the butter in the freezer for a minimum of 2 hours, but preferably overnight.');
	n.add('You can refrigerate the pastry for up to 3 days or freeze it to use at a later day. Once you put the pastry in the fridge and it relaxes, it will get a little wetter, so factor that in');


