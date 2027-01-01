const recipeData = {"title":"One Pan Sausage Tray Bake","version":"2.3.1","type":"Main","meal":["Main"],"style":[],"diet":["Lactose Free","Gluten Free"],"hero":["Sausage"],"keyword":["All in One","Simple"]}

//Version 2.3.1






h = new header(`One Pan Sausage Tray Bake`,`Main`);

i = new info('Prep Time', '5 min');

i = new info('Cook Time','45 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative','Stacey Claire');

i = new ingredient();
	i.add(4, ' potatoes','cubed 2cm');
	i.add(1, ' large sweet potato','cubed 2cm');
	i.add(1, ' beetroot','cubed 2cm');
	i.add(1, ' red onion','cubed 2cm');
	i.add(1000, 'g sausages');
	i.add('Salt and pepper','to taste');
	i.add(2, ' tbsp Italian herbs');
	i.add('Olive oil','to drizzle');
	i.add(0.5, ' bunch kale','leaves shredded');
	i.add(2, ' handfuls green beans');

m = new method();
	m.add('Preheat the oven to 200&deg;C. Grease a baking tray and add the onion, potato, beetroot and sweet potato. Sprinkle over the Italian herbs, salt and peper and drizzle with olive oil.');
	m.add('Add the sausages, <note-ref>giving them a gentle push to sit in the vegetables,</note-ref> and bake for 35 minutes.');
	m.add('Give the potatoes a stir and flip the sausages. <note-ref>You may need to place the tray back into the oven if the potatoes aren’t crispy.</note-ref> Add the kale and green beans, stir and bake for a further 10 minutes to soften.');


