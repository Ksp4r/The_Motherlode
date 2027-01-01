const recipeData = {"title":"Spicy Bean Hotpot","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0





new header(`Spicy Bean Hotpot`,`Main`,`Deliciously packed with vegetables, spices and pulses, this hearty hot pot is an ideal dinner for all the family. Healthy and filling, it’s a good source of protein, fibre and essential vitamins and minerals`);

i = new info('Prep Time', '15 min');

 i = new info('Cook Time', '1 hr');

 i = new serving('Yield', 4, 'serves');

 i = new info('Derivative', 'avogel.co.uk');

i = new ingredient('');
	i.add(1, ' tsp coconut oil');
	i.add(3, ' carrots,<note-ref>chopped');
	i.add(1, ' onion,<note-ref>chopped');
	i.add(1, ' large leek,<note-ref>chopped');
	i.add(1, ' parsnip,<note-ref>chopped');
	i.add(3, ' sticks celery,<note-ref>chopped');
	i.add(4, ' cloves garlic,<note-ref>roughly chopped');
	i.add(1, ' tbsp tomato puree');
	i.add(2, ' chillies,<note-ref>chopped, Note 1');
	i.add(1, ' tsp smoked paprika');
	i.add(1, ' jar passata / 2 tins chopped tomatoes');
	i.add(250, 'ml red wine');
	i.add(3, ' bay leaves');
	i.add(3, ' tins pulses,<note-ref>Note 2');
	i.add('salt & black pepper,<note-ref>for seasoning');


m = new method('');
	m.add('Preheat the oven to 160&deg;C.');
	m.add('heat the oil in an oven proof pan or casserole pot over the stove.');
	m.add('Add the carrots and onion and cook until the onion is soft and translucent.');
	m.add('Add the rest of the vegetables, garlic, tomato puree, chilli, paprika, tomatoes, red wine, bay leaves and seasoning. Cook for 3-4 minutes, then add the beans');
	m.add('Place the covered casserole dish into the oven for about 1 hour until the hot pot is bubbling, the vegetables are cooked and you are ready to eat. Remove the bay leaves before serving.');

n = new notes();
	n.add('Chilli can be added/removed for spice as prefered.');
	n.add('Pulses - Choose from adzuki, borlotti, butter, red kidney, chickpeas, etc.');


