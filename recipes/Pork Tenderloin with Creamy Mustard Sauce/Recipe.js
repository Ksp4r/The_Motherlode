const recipeData = {"title":"Pork Tenderloin with Creamy Mustard Sauce","version":"2.4.0","type":"Main","meal":["Main"],"style":[],"diet":["Gluten Free","Nut Free"],"hero":["Pork Tenderloin"],"keyword":["Fast"]}

//Version 2.4.0






h = new header(`Pork Tenderloin with Creamy Mustard Sauce`,`Main`);
	h.add('This is one of those recipe gems that proves just few ingredients and minimal effort can still deliver a knock-out dish!');
	h.add('It’s easy enough for a weeknight meal, but can step up as a dish elegant enough for company. A pinch of fresh tarragon adds a lovely sweet aniseed flavour, while mustard brings the oomph and thickens the sauce.');
	h.add('The cook time is affected by the size of the pork fillet, so a meat thermometer is highly recommended to ensure the pork is cooked perfectly.');

i = new info('Prep Time','8 min');

i = new info('Cook Time','20 min');

i = new info('Rest Time', '5 min');

i = new serving('Yield', 5, 'Serves');

i = new info('Derivative','RecipeTin Eats');

i = new ingredient();
	i.add(1000, 'g pork tenderloin','note 1');
	i.add(1, ' tsp salt');
	i.add(1, ' tsp pepper');
	i.add(2, ' tbsp vegetable / canola / olive oil');

i = new ingredient('Sauce:');
	i.add(125, 'ml thickened cream');
	i.add(1, ' tbsp dijon mustard','note 3');
	i.add(1, ' tbsp whole grain mustard','note 3');
	i.add(2, ' tsp tarragon','finely chopped, note 4');
	i.add(2, ' tsp parsley','finely chopped, note 4');
	i.add(0.5, ' tsp salt');
	i.add(0.5, ' tsp pepper');
	i.add(1, ' - 2 tbsp water','as needed');

m = new method('Cook the Tenderloin:');
	m.add('Preheat the oven to 200&deg;C. Place a rack over a tray. <note-ref> to rest the cooked meat.</note-ref>');
	m.add('Sprinkle the tenderloins all over with salt and pepper.');
	m.add('Heat oil in a large oven-proof skillet over medium-high heat. Sear pork all over until golden. <note-ref>This takes around 5 minutes, I sear 4 sides.</note-ref>');
	m.add('Transfer the skillet with the pork in it to the oven. Bake for 12 – 15 minutes or until an instant read thermometer reads 65&deg;C. <note-ref>This will have a blush of pink, a perfect medium for optimum juiciness. For no pink at all, add 3 minutes cooking and target an internal temperature of 68&deg;C. See note 5.</note-ref> Remove pork from skillet and transfer to the resting rack for 5 minutes.');
m = new method('Make the Creamy Mustard Sauce:');
	m.add('Return same skillet to the stove over medium heat. Add cream and both mustards. Mix well, scraping the bottom of the pan to dissolve any golden bits stuck to the base of the pan into the sauce for added flavour. Once it becomes hot but not simmering, stir in salt, pepper, tarragon and parsley. <note-ref>If the sauce seems too thick, thin with a little water as needed.</note-ref> No need to simmer, the sauce is done!');
	m.add('Slice into 2 – 2.5cm slices. Serve with Creamy Mustard Sauce!');

n = new notes();
	n.add('If you see a thin transparent membrane on the meat (known as silver skin), it is best to trim that off before cooking. Some butchers already trim it off. If you forget to, it’s not a big deal however. Trimming excess fat is optional.');
		n.write('Tenderloin is not the same as pork loin. Tenderloin is tail-shaped: long, thin with a tapering end. Loin is much larger and thicker, often with a fat cap and skin.');
	n.add('If you must go low-fat, I won’t stop you! But the mouthfeel obviously won’t be the same, and the sauce will be a touch thinner.');
	n.add('Dijon mustard is for thickening and flavour. Seeded mustard is for little pops of mustard taste and for the lovely dotted look in the sauce. Definitely do not skip the Dijon but if you don’t have seeded mustard, that’s ok. Just add another &frac12; tbsp of Dijon.');
	n.add('A hint of tarragon adds a gentle, sweet and fresh aniseed flavour to this sauce that is just delicious so I really recommend using it if you can. Parsley can be skipped on the other hand without compromising the flavour of the sauce.');
		n.write('If you don’t have tarragon, try one of these combinations of fresh herbs:');
			n.sub('&frac12; tsp thyme + 1&frac12;  tsp parsley');
			n.sub('All parsley');
			n.sub('&frac12; tsp chives + 1&frac12; tsp parsley');
	n.add('An instant-read thermometer is highly recommended to target perfect internal temperatures. Tenderloin is a lean cut of meat prone to overcooking quickly. ');
		n.write('These are cook time guides for the recommended internal temperature of 65&deg;C which is medium (ie. a faint blush of pink and optimum juiciness):');
			n.sub('300g: 9 minutes');
			n.sub('400g: 10 - 11 minutes');
			n.sub('500g: 13 - 15 minutes');
		n.write('If you prefer no pink centre at all, increase the cook times by 3 minutes and target an internal temperature 68&deg;C.');
		
n = new nutrition();
	n.energy.cals = 357;
	n.carbs.g = 2;
	n.protein.g = 38;
	n.fat.g = 21;
	n.sfat.g = 8;
	n.chol.mg = 151;
	n.Na.mg = 870;
	n.K.mg = 772;
	n.fibre.g = 1;
	n.sugar.g = 1;
	n.vitA.IU = 398;
	n.vitC.mg = 1;
	n.Ca.mg = 42;
	n.Fe.mg = 2;
n.show();


