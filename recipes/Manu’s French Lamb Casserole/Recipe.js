const recipeData = {"title":"Manuâ€™s French Lamb Casserole","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0





h = new header(`Manu’s French Lamb Casserole`,`Main`);
	h.add('Manu loves the rich flavour in this casserole.');

i = new info('Prep Time', '15 min');

 i = new info('Cook Time', '1 hr');

 i = new serving('Yield', 4, 'Serves');

 i = new info('Derivative','Woolworths Fresh Ideas');

i = new ingredient('');
i.add(1000, 'g lamb','diced');
i.add(2, ' tbsp plain flour');
i.add(2, ' tbsp olive oil');
i.add(2, ' cloves garlic','crushed');
i.add(1, ' bunch globe onions','green parts trimmed');
i.add(1, ' bunch dutch carrots','trimmed & peeled');
i.add(400, 'g tinned tomatoes');
i.add(2, ' tbsp tomato paste');
i.add(100, 'ml dry white wine');
i.add(1000, 'ml chicken stock');
i.add(3, ' sprigs thyme');
i.add(1, ' bay leaf');
i.add(1, ' cup risoni pasta');

m = new method('');
	m.add('Dust the lamb with flour and set aside. Heat the oil in a large cast-iron casserole pot over medium heat. Cook the lamb in batches for 5 minutes, or until golden all over, and transfer to a plate.');
	m.add('Add the garlic to the pot and cook for 1 minute. Add onion, carrot, tomato, tomato paste, wine, stock, thyme and bay leaf. Stir to combine, add the lamb and bring mixture to a boil. Simmer, uncovered, for 50 minutes or until the lamb is tender. Cook the risoni as per package instructions. Serve and enjoy.');


