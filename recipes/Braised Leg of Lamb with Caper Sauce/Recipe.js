const recipeData = {"title":"Braised Leg of Lamb with Caper Sauce","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0





 
h = new header(`Braised Leg of Lamb with Caper Sauce`,``);

new info('Prep Time', '10 min');

new info('Cook Time', '3 hrs');

new serving('Yield', 1, ' Leg');

new info('Derivative', 'Alive and Cooking');

i = new ingredient('');
	i.add(1, ' leg of lamb');
	i.add('Salt & pepper');
	i.add(200, 'g butter');
	i.add(3, ' large onions','sliced');
	i.add(1, ' sprig fresh rosemary');
	i.add(3, ' bay leaves');
	i.add(10, ' black peppercorns');
	i.add(750, 'ml white wine');
	i.add(1200, 'ml chicken stock');
	i.add(300, 'ml double cream');
	i.add(75, 'g baby capers');


m = new method('Prepare/roast the lamb:');
	m.add('Preheat the oven to 170&deg;C. Season the lamb all over with salt and pepper. Rub the inside of an ovenproof casserole dish with butter, Place the lamb into the dish and scatter the onions on top.');
	m.add('Place the rosemary, bay leaves and peppercorns into the casserole dish, pour in the white wine and half the stock, cover with alfoil and bake for 3 hours, or until the lamb is meltingly tender.');

m = new method('Prepare the caper sauce:');
	m.add('Simmer the chicken stock in a small pan until reduced in volume by half.');
	m.add('Stir in the cream and capers and simmer for 2-3 minutes. ');
	m.add('Season with salt & pepper to taste, then set aside.');

m = new method('Present and serve:');
	m.add('Remove the lamb from the oven and spoon the cooked onions onto a large serving plate.');
	m.add('Thickly slice the lamb and lay over the onions.');
	m.add('Drizzle over the warm caper sauce. Serve immediately.');


