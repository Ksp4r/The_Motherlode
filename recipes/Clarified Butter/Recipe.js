const recipeData = {"title":"Clarified Butter","version":"3.0.0","type":"Method","meal":["Method"],"style":[],"diet":["Vegetarian","Nut Free","Gluten Free"],"hero":[],"keyword":["Fast","Simple"]}

//Version 3.0.0






h = new header(`Clarified Butter`,`Method`);
	h.add('Ghee is a form of clarified butter, where butter that is simmered until the water content is evaporated, then the milk solids are strained out to leave just pure gold butter fat with a nutty, intense butter flavour.');
	h.add('It’s shelf stable, has a higher smoke point than butter so you can pan fry and roast on high heat without smoking out your house.');
	h.add('Chef-secret ingredient, used in many recipes in place of ordinary butter for extra flavour in dishes like ' + lnk('Hollandaise Sauce') + ', make pan fried things like '+lnk('Crispy Potato Rosti','Potato Rosti')+' super crispy, and the traditional fat used in Indian curries.');

i = new info('Prep Time','3 min');

i = new info('Cook Time', '10 min');

i = new serving('Yield', 220, 'ml');

i = new info('Derivative','RecipeTin Eats');

{let i = new ingredient();
	i.add(250, 'g unsalted butter','cubed 2.5cm');

}

m = new method();
	m.add('Put butter in a pan and let it melt over medium-low heat. <note-ref>Use a small / medium saucepan or small skillet with a silver base so it’s easier to see when milk solids are golden.</note-ref>');
	m.add('Leave to simmer for 10 minutes. <noter-ef>It will start to foam at about 5 minutes, by 7 minutes most of the foam will be gone, and by the end the foam should be almost all gone. The ghee is ready when the milk solids that settle on the base of the pan turn golden.</note-ref> ');
	m.add('Strain through a mesh colander lined with a single sheet of paper towel, then pour into a jar for storage. Keep in the pantry 3 months, <note-ref>firms to peanut butter consistency,</note-ref> or fridge 1 year. <note-ref>Hardens like butter.</note-ref>');
	
m = new method('To Use:');
	m.add('Use in place of butter or fat for pan frying, roasting and sauces. <note-ref>The smoke point of ghee / clarified butter is 230&deg;C, which is considerably higher than common oils such as vegetable oil and olive oil, so it won’t smoke and burn.</note-ref>',1);
	m.add('Use with caution in baking recipes - such as cakes and cookies.');

n = new notes();
	n.add('When scaling the recipe up, it will take longer for the water to evaporate after which the foam will subside, fall to the bottom and turn brown. Use a skillet if you can - lower walls = faster evaporation (but don’t use one too big, you don’t want the butter spread too thin).');
	n.add('When scaling the recipe down, use a smaller saucepan otherwise the butter will spread too thinly and will be difficult to monitor.');


