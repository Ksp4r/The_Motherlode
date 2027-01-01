const recipeData = {"title":"Classic Tiramisu","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Classic Tiramisu`,`Dessert`);
	h.add('Italians know good food. And combining mascarpone, coffee, kahlua, finger biscuits and cocoa powder to create this spongey, syrupy dessert has to be one of their best ideas. With a creamy mascarpone filling and bold coffee flavour it is no surprise that tiramisu has become a family favourite.');

i = new info('Prep Time', '30 min');

i = new info('Marinate Time:');
	i.add(6, ' hrs');

i = new serving('Yield', 12, 'Serves');

i = new info('Derivative','Women’s Weekly');

i = new ingredient('');
	i.add(2, ' tbsp instant coffee');
	i.add(180, 'ml boiling water');
	i.add(125, 'ml marsala<note-ref>, + 2 tbsps extra</note-ref>');
	i.add(60, 'ml kahlua');
	i.add(3, ' eggs<not-ref>, yolks separated</note-ref>');
	i.add(110, 'g caster sugar<note-ref>, 55g extra</note-ref>');
	i.add(500, 'g mascarpone');
	i.add(80, 'ml thickened cream');
	i.add(375, 'g cmass sponge-finger biscuits');
	i.add('Sifted cocoa powder<note-ref>, for dusting</note-ref>');

m = new method('');
	m.add('Combine instant coffee and boiling water in a shallow bowl. Stir in marsala and Kahlua.');
	m.add('Beat the egg yolks and sugar in a medium bowl with an electric mixer until light and fluffy <note-ref>(about 4-5 minutes)</note-ref>.');
	m.add('Fold in the mascarpone and add the extra marsala into the egg yolk mixture until just combined.');
	m.add('Beat egg whites and extra sugar in a clean, small bowl with an electric mixer until soft peaks form. Gently fold egg white mixture into mascarpone mixture and then fold in the thickened cream.');
	m.add('Dip half the biscuits, one at a time, for 1-2 seconds only, into coffee mixture and arrange biscuits in a single layer in a 2L square or rectangular dish.');
	m.add('Spread half the mascarpone mixture over the biscuits. Repeat with remaining biscuits and mascarpone mixture. Cover, refrigerate overnight.');
	m.add('Just before serving tiramisu, dust the top with sifted cocoa.');

n = new notes();
	n.add('Not suitable to freeze. Choose a sweeter variety of marsala when using in desserts. If you have an espresso machine, make 180ml of short black coffee instead of using instant.');
	


