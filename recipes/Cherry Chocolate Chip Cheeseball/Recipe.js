const recipeData = {"title":"Cherry Chocolate Chip Cheeseball","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Cherry Chocolate Chip Cheeseball`,`Dessert`,`A delicious, sweet Cheese ball filled with Maraschino Cherries and mini Chocolate Chips!`);

i = new info('Prep Time', '10 min');

i = new info('Chill Time:');
	i.add(4, ' hrs');

i = new serving('Yield', 12, 'Serves');

i = new info('Derivative','Shugary Sweets');

i = new ingredient('');
	i.add(225, 'g cream cheese<note-ref>, softened</note-ref>');
	i.add(0.25, ' cup unsalted butter<note-ref>, softened</note-ref>');
	i.add(0.25, ' cup maraschino cherry juice');
	i.add(2.25, ' cups caster sugar');
	i.add(0.25, ' cup maraschino cherries<note-ref>, chopped</note-ref>');
	i.add(0.5, ' cup mini chocolate chips');
	i.add(0.5, ' cup mini chocolate chips<note-ref>, for topping</note-ref>');

m = new method('');
	m.add('In a large mixing bowl, beat cream cheese and butter until combined. Add cherry juice and powdered sugar until fully blended. Fold in chopped cherries and mini chocolate chips.');
	m.add('At this point you can either serve immediately...or continue on to make as a cheeseball. For the cheeseball, line a rounded bowl with plastic wrap. Pour mixture into bowl, bringing up sides of plastic wrap to cover the top. Refrigerate overnight.');
	m.add('When ready to serve, invert cheeseball onto serving plate and press remaining &frac12; cup mini chips into the cheeseball. Serve with graham crackers, animal cookies, apple slices, pretzels, etc!!');

n = new notes();
	n.add('Having made this several times, it occasionally comes out too soft to set up. I have yet to figure out the rhyme or reason why sometimes it’s soft, and sometimes it sets up fine. When it it too soft, rolling it in chocolate chips does help! Or putting it in a bowl and serving as a dip works too!');

n = new nutrition();
	n.energy = '272cal';
	n.protein.v = '2g';
	n.fat.v = '15g';
	n.sfat.v = '9g';
	n.chol.v = '29mg';
	n.carbs.v = '36g';
	n.sugar.v = '34g';
	n.fibre.v = '1g';
	n.Na.v = '74mg';
n.show();
	


