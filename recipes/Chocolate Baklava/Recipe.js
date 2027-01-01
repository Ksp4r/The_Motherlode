const recipeData = {"title":"Chocolate Baklava","version":"1.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 1.0.0






h = new header(`Chocolate Baklava`,`Dessert`,`Baklava is a popular Greek dessert that includes layers of chopped nuts and phyllo and is topped with a syrup made from sugar or honey. Over the years, however, variations such as baklava made with chocolate have increased in popularity, especially in Greece. Bakeries add the chocolate in one of two ways - by making chocolate phyllo dough or by including chocolate in the filling. This version has plenty of chocolate in the filling.`);
	  
i = new info('Derivative','Greek Boston');

i = new ingredient('');
	i.add('Sticks of butter<note-ref>, as needed');
	i.add(450, 'g Phyllo dough');
	i.add(450, 'g chopped nuts');
	i.add(1, ' cup mini semisweet chocolate chips');
	i.add(0.25, ' cup granulated sugar');
	i.add(0.5, ' tsp cinnamon');

i = new ingredient('For the Syrup:');
	i.add(2, ' cups sugar');
	i.add(1, ' cup honey');
	i.add(3, ' cups water');
	i.add(1, ' cinnamon stick');

m = new method('');
	m.add('Preheat the oven to 165&deg;C.');
	m.add('Melt one stick of butter in the microwave or in a medium saucepan. You could need up to 3 sticks of nutter for this recipe, but just melt the sticks as needed. You don’t need to have a heavy hand when brushing the phyllo with butter.');
	m.add('Brush a 22.5 x 32.5cm baking dish on the bottom and all the sides with the butter using a pastry brush. Place 1 sheet of phyllo dough into the baking dish and brush with butter. Place a second pastry sheet on top of the first and butter again. Repeat until 6 layers of buttered pastry sheets have been built up.');
	m.add('To make the filling, mix the nuts, chocolate, sugar, cinnamon, and cloves into a medium-sized mixing bowl. Sprinkle top pastry sheet thick with walnut mixture and place one sheet of phyllo on top of the mixture. Brush the sheet with melted butter, and then place another sheet of phyllo on top. Brush that sheet with butter, as well. Repeat in same manner until all ingredients have been used, ending with 6 pastry sheets.');
	m.add('Brush top with remaining butter and trim edges with sharp knife. Cut diagonal lines the length of the pan to make diamond shaped pieces. Sprinkle with water.');
	m.add('Bake in the center of the oven for about 1 hour or until golden.');
	m.add('While the baklava is baking, make the syrup. Add the sugar, water and cinnamon stick to a large saucepan. Bring to a boil and then simmer the syrup for about 10 minutes. Pour the hot syrup on top of the baklava right after it comes out of the oven. Let the baklava sit on the counter at room temperature until cooled completely. Refrigerate for at least 2 hours before cutting into small pieces.');
	m.add('Just before cutting, you can garnish the baklava with swirls of melted chocolate or a dusting of cocoa powder, if desired.');
	
n = new notes();
	n.phyllo();
	


