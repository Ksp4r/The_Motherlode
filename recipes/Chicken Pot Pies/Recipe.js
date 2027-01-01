const recipeData = {"title":"Chicken Pot Pies","version":"1.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chicken Pot Pies`,`Main`,`Chicken potpie, a comfort food classic, gets unexpected flavor, and kick, from cognac.`);

i = new serving('Yield', 6, 'Pies');

i = new info('Derivative','Martha Stewart');

i = new ingredient('');
	i.add(1, ' whole chicken<note-ref>, ~1.5kg</note-ref>');
	i.add(5, ' tbsp unsalted butter');
	i.add(450, 'g Yukon gold potatoes<note-ref>, peeled and diced</note-ref>');
	i.add(3, ' medium carrrots<note-ref>, peeled and diced</note-ref>');
	i.add(1, ' medium onion<note-ref>, peeled and diced</note-ref>');
	i.add(340, 'g cremini mushrooms<note-ref>, trimmed and quartered</note-ref>');
	i.add(1/3, ' cup cognac');
	i.add(5, ' tbsp plain flour');
	i.add(1, ' cup whole milk');
	i.add(1, ' cup peas');
	i.add(2, ' tbsp fresh flat-leaf parsley<note-ref>, chopped</note-ref>');
	i.add(2, ' tbsp fresh thyme leaves');
	i.add('cooking salt and black pepper');
	i.add(1.5, ' sheets frozen puff pastry<note-ref>, thawed</note-ref>');
	i.add(1, ' large egg + 1 egg yolk');

m = new method('');
	m.add('Place chicken in a large stockpot and add enough water to cover by 0.5cm. Bring to a boil over medium-high heat, reduce to a simmer, and cook until chicken is cooked through (until an instant-read thermometer inserted into the thickest part registers 75&deg;C), about 50 minutes to 1 hour. ');
	m.add('Use tongs to remove chicken. When cool enough to handle, pull off and discard the skin, then separate the meat from the bones and tear into bite-size pieces. Reserve 2 cups of stock for the pot pie and the rest for another use.');
	m.add('In a large heavy-bottomed pot, melt butter over medium-high heat. Add potatoes, carrots, and onion. Cook, stirring occasionally, until potatoes and carrots are fork-tender, 10 to 12 minutes. Add mushrooms, cooking until mushrooms are heated through. Add cognac and cook for 2 minutes. Add flour and cook, stirring, for 1 minute. Pour in reserved 2 cups chicken stock and milk. Bring to a simmer; cook, stirring constantly, until thick and bubbly, 2 to 3 minutes. Stir in chicken, peas, parsley, and thyme. Season with salt and pepper. Ladle into six 350ml ramekins, let cool.');
	m.add('Roll out thawed puff pastry on a lightly floured surface to a 6mm thickness. Cut out six circles that are 2.5cm wider than ramekins or bowls being used. Cut a 12mm vent hole in the center of each circle. Transfer puff pastry circles to a parchment-lined baking sheet and freeze for 20 minutes.');
	m.add('In a small bowl, whisk together egg, egg yolk, and 1 teaspoon water. Remove puff pastry circles from freezer. Top each ramekin with a puff pastry circle, crimping edges over sides to seal, and brush with egg wash. Transfer to refrigerator and chill for 30 minutes.');
m.add('Preheat oven to 220&deg;C. Transfer ramekins to a rimmed baking sheet. Bake until puff pastry is deep golden brown and filling is bubbling, 20 to 25 minutes.');
	


