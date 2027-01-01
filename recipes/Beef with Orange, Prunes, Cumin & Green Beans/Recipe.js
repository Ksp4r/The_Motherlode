const recipeData = {"title":"Beef with Orange, Prunes, Cumin & Green Beans","version":"3.0.0","type":"Main","meal":["Main"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0





base = 6;

new header(`Beef with Orange, Prunes, Cumin & Green Beans`,`Main`,`Here’s a hearty beef dish that’s a rich blend of spicy and sweet, thanks to cumin, tumeric, orange juice and juicy prunes.`);

i = new info('Prep Time', '20 min');

i = new info('Cook Time', '2 hrs 20 min');

i = new serving('Yield', 6, 'Serves');

i = new info('Derivative', 'Good Taste');

i = new ingredient('');
	i.add(40, 'g plain flour');
	i.add(1250, 'g beef casserole / blade steak<note-ref>, cut into 5cm pieces</note-ref>');
	i.add(80, 'ml olive oil');
	i.add(2, ' large brown onions<note-ref>, thinly sliced</note-ref>');
	i.add(70, 'g tomato paste');
	i.add(1, ' tsp ground tumeric');
	i.add(2.5, ' tsp ground cumin');
	i.add(500, 'ml fresh orange juice');
	i.add(375, 'ml  beef stock');
	i.add(180, 'g pitted prunes');
	i.add(400, 'g green beans<note-ref>, trimmed</note-ref>');


m = new method('');
	m.add('Place the flour on a plate. Season with salt and pepper. Add the beef and toss to coat. Shake off excess.');
	m.add('Heat 2 tbsp of the oil in a large flameproof casserole dish over medium high heat. Add half the beef and cook, turning occasionally, for 5 minutes or until browned. Transfer to a plate. Repeat with 1 tbsp of oil and the remaining beef, reheating the dish between batches.');
	m.add('Heat the remaining oil in the dish. Add the onion and cook, stirring often, for 5 minutes or until softened. Add the tomato paste, tumeric and cumin and cook, stirring, for 1 minute or until aromatic. Return the beef to the pan with the orange juice, stock and prunes. Bring to a simmer.');
	m.add('Reduce heat to very low. Cook, partially covered, for 1 hour. Add the beans and cook, covered, for a further 1 hour or until the meat and beans are very tender. Season with salt and pepper and serve with rice or ' + lnk('Saffron Pilaf"> Saffron Pilaf') + '.');

n = new notes();
	n.add('After allowing to cool slightly, transfer to a large, airtight container. Place in the fridge for 2-3 hours to chill then freeze for up to 3 months. Thaw overnight in the fridge, then place the beef mixture in a large saucepan and cook over medium heat until heated through.');

n = new nutrition();
n.energy.kJ = 3695;
n.protein.g = 55;
n.fat.g = 40;
n.sfat.g = 12;
n.carbs.g = 77;
n.fibre.g = 9;
n.show();


