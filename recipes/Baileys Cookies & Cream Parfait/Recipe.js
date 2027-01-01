const recipeData = {"title":"Baileys Cookies & Cream Parfait","version":"3.0.0","type":"Dessert","meal":["Dessert","Alcoholic"],"style":[],"diet":["Vegetarian","Nut Free"],"hero":["Oreos","Irish Cream"],"keyword":[]}

//Version 3.0.0






new header(`Baileys Cookies & Cream Parfait`,`Dessert`,`These Baileys cookies and cream parfaits are a decadent dessert packed with layers of thick chocolate cream, boozy Baileys cream, and crumbled Oreo cookies.`);

i = new info('Prep Time','20 min');

i = new serving('Yield',3, 'Parfaits');

i = new info('Derivative','Homemade Hooplah');

{let i = new ingredient('');
	i.add(15, ' Oreos');
	i.add(115, 'g semi-sweet chocolate','roughly chopped');
	i.add(0.5, ' cup milk');
	i.add(2, ' cups heavy whipping cream','very chilled');
	i.add(1/3, ' cup Baileys irish cream','very chilled');
	i.add(0.25, ' cup powdered sugar');

}
m = new method('');
	m.add('Crush the Oreo cookies into crumbles, then set aside.');
	m.add('Place chopped semi-sweet chocolate in a small bowl. Heat milk until steaming, then pour over chocolate. Let sit for 2-3 minutes, then stir. If any chunks of chocolate remain, heat in the microwave for 30-second intervals until all the chocolate has melted. Mixture will be very liquid, like chocolate milk. Set aside and let cool to room temperature.');
	m.add('Using a stand mixer (or hand mixer + large bowl), add in heavy cream, Baileys, and powdered sugar and beat on high speed until stiff peaks form, about 5-7 minutes.');
	m.add('Divide cream mixture in half. The first half of the whipped cream will be left alone and is ready to use in the parfait. The second half will be mixed with the chocolate. When ready, slowly add the chocolate mixture over this half of the whipped cream, gently (yet thoroughly) folding them together until completely mixed.');
	m.add('To assemble the parfaits: Using a pastry bag (or just a spoon), add layers of the cream and crushed cookies as you see fit. To do this I layered chocolate, then cream, then cookies, then cream again, then chocolate again, then cream again, and finally finish with any remaining cookie crumbles on top.');
	m.add('Parfaits can be served immediately. If you’d like the chocolate layer to be firmer, chill parfaits for 2-3 hours before serving.');

n = new nutrition();
	n.cal = 1197;
	n.protein.g = 11;
	n.fat.g = 90;
	n.sfat.g = 52;
	n.chol.mg = 224;
	n.carbs.g = 85;
	n.sugar.g = 56;
	n.fibre.g = 5;
	n.Fe.mg = 8;
	n.Na.mg = 358;
	n.K.mg = 516;
	n.Ca.mg = 186;
	n.vitA.IU = 2,418;
	n.vitC.mg = 1;
n.show();


