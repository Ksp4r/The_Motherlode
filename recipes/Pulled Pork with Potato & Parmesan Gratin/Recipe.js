const recipeData = {"title":"Pulled Pork with Potato & Parmesan Gratin","version":"2.4.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 2.4.0






h = new header(`Pulled Pork with Potato & Parmesan Gratin`,`Main`);
	h.add('');

i = new info('Prep Time', '1 day');

i = new info('Cook Time','8 hrs');

i = new serving('Yield', 4, 'Serves');

i = new info('Derivative','Baccarat');
	i.add('Le Connoiseur');

i = new ingredient('For the Pulled Pork:');
	i.add(2000, 'g pork shoulder roast','trimmed');
	i.add(3, ' tbsp pork spice rub');
	i.add(300, 'ml chicken stock');
	i.add(200, 'ml cloudy apple juice','or apple cider');
	i.add(250, 'ml BBQ sauce');
	i.add('Soft bread rolls','to serve');

i = new ingredient('For the Gratin:');
	i.add(15, 'g butter');
	i.add(1500, 'g potatoes','peeled and sliced as thinly as possible');
	i.add(125, 'g parmesan','grated');
	i.add(0.5, ' whole nutmeg','grated');
	i.add(600, 'ml double cream');

m = new method('Prepare the Pork:');
	m.add('Start the recipe one day ahead by rubbing the pork in the spice rub, wrapping tightly in cling film, and refrigerating for at least 12 hours');
	m.add('preheat the oven to 160&deg;C. Place the pork into a cast iron pot and pour in the stock and apple juice. Cover with a lid and slow cook for 5 - 8 hours, until very tender. <note-ref>Check halfway through and add more stock if dry.</note-ref>');
	m.add('Shred the meat using 2 forks. <note-ref>Discard any fatty bits and skim any fat off the surface of the liquid.</note-ref> Add half the BBQ sauce and combine well.');
m = new method('Make the Gratin:')
	m.add('Grease a baking dish with butter. Layer &frac13; of the potato into the dish, scatter &frac13; of the parmesan, season with salt and pepper and sprinkle over &frac13; of the nutmeg. Repeat twice more, then slowly pour over the cream.');
	m.add('About 1&frac12; hours before the pork is ready, add the gratin to the oven. in the final 15 minutes of cooking, scatter more cheese over the gratin and return to the oven until golden.');
	m.add('Serve the pork in soft bread rolls, with a side of gretin and the rest of the sauce. ');


