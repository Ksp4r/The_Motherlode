const recipeData = {"title":"French Toast","version":"1.0.0","type":"Breakfast","meal":["Breakfast"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`French Toast`,`Breakfast`,`A recipe everyone should know! Made for using up leftover bread, but if you want the ultimate French Toast experience, use brioche bread. There’s no need to use sugar if you’re dousing with maple syrup - plus it burns easily. Best made with stale bread, otherwise, see Note 1. `);
	
i = new info('Prep Time', '2 min');
	
i = new info('Cook Time', '10 min');
	
i = new serving('Yield', 6, 'Slices');
	
i = new info('Derivative','RecipeTin Eats');
	
i = new ingredient('');
	i.add(6, ' slices brioche / white sandwich bread<note-ref>, stale, note 1</note-ref>');
	i.add(15, 'g + 15g butter<note-ref>, separated</note-ref>');
	
i = new ingredient('Egg Mixture:');
	i.add(2, ' large eggs<note-ref>, ~60g each</note-ref>');
	i.add(125, 'ml milk');
	i.add(0.5, ' tsp ground cinnamon');
	i.add(1, ' tsp vanilla extract');
	
i = new ingredient('Macerated Strawberries <note-ref>(Optional)</note-ref>:');
	i.add(250, 'g strawberries<note-ref>, halved</note-ref>');
	i.add(1, ' tbsp white sugar');
	
i = new ingredient('To Serve:');
	i.add('Maple Syrup');
	i.add('Butter');
	
m = new method('');
	m.add('Whisk together Egg Mixture in a bowl. <note-ref>Whisk vigorously to avoid cinnamon floating on top.</note-ref>');
	m.add('Melt 15g tbsp butter in a non stick skillet over medium heat.');
	m.add('Dunk a piece of bread quickly into the egg mixture, coating both sides. Place in pan. Repeat with more slices to fill the pan, but don’t crowd it. <note-ref>Do 2 or 3 at a time</note-ref>.');
	m.add('Cook for 2&frac12; - 3 minutes on each side until the surface is golden, then transfer to serving plates.');
	m.add('Add more butter into the pan and cook remaining bread.');
	m.add('Serve with butter and plenty of maple syrup, and Macerated Strawberries if using!');
m = new method('Macerated Strawberries <note-ref>(Optional)</note-ref>:');
	m.add('Toss strawberries with sugar, set aside for 20 minutes+. The strawberries will soften and sweat, and create a bit of syrup.');
	
n = new notes();
	n.add('Brioche is hands down the most indulgent bread, also Challah <note-ref>(jewish bread)</note-ref> is excellent. After this is good ole’ sandwich bread <note-ref>(preferably thick cut)</note-ref>, followed by crusty artisan breads <note-ref>(sourdough etc)</note-ref>, then everything and anything else. Sliced bread rolls, french stick, baguettes, even things like Hot Cross Buns and other sweet rolls.<br/><br/>Slightly stale bread is better as fresh bread tends to soak up the mixture too quickly, causing the French Toast to be soggy inside. If your bread is super fresh, pop it in the oven at 180&deg;C for 3 minutes on each side, just to dry it out slightly without colouring. Do not do this step if using crusty sourdough. It doesn’t need it.');
	n.add('Cinnamon and vanilla is recommended, but still absolutely delish without.');
	n.add('I personally don’t recommend using cream in place of milk. I know it might seem like it will make it richer, but it leaves a greasy feel in the mouth.');
	n.add('The right egg to milk ratio is quite important - I think 2 eggs to &frac12; cup of milk is perfect.');
	n.add('I don’t use sugar in the egg mixture because there’s plenty of sweet poured on top later, and it makes the bread prone to burning.');

n = new nutrition();
	n.serve = '3 slices <note-ref>(white sandwch bread, without topping)</note-ref>';
	n.energy = '314cal';
	n.protein.v = '7g';
	n.fat.v = '14g';	
	n.sfat.v = '8g';
	n.chol.v = '32mg';
	n.carbs.v = '37g';
	n.sugar.v = '4g';
	n.fibre.v = '2g';
	n.Fe.v = '2.7mg';
	n.Na.v = '475mg';
	n.K.v = '86mg';
	n.Ca.v = '201mg';
	n.vitA.v = '375IU';
n.show();
	


