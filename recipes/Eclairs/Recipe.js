const recipeData = {"title":"Eclairs","version":"3.0.0","type":"Dessert","meal":["Dessert"],"style":[],"diet":[],"hero":[],"keyword":[]}

//Version 3.0.0






new header(`Eclairs`,`Dessert`,`While éclairs in the wonderful world of French pastries are made with custard hidden inside, éclairs as we know them here in Australia are split and generously filled with whipped cream. A neat trick for a great éclair cream filling is adding mascarpone. It adds structure so the cream doesn’t completely squirt out when you take a bite (because don’t you just hate that!?), as well as improving storage quality. And as for the choux pastry? It’s light-as-air and beautifully crisp, something you rarely see with store bought eclairs!`);

i = new info('Prep Time', '45 min');

i = new info('Cook Time', '2 hrs');

i = new serving('Yield', 20, 'eclairs');
 
i = new info('Derivative', 'RecipeTin Eats');

i = new ingredient('Choux Pastry:');
	i.add(100, 'g unsalted butter<note-ref>, cubed ~1cm');
	i.add(1, ' cup water');
	i.add(150, 'g plain flour');
	i.add(1, ' pinch cooking salt');
	i.add(4, ' large eggs<note-ref>, room temperature, note 1');
i = new ingredient('Shiny Chocolat Glaze:');
	i.add(100, 'g 70% cocoa dark chocolate block<note-ref>, finely chopped, note 2');
	i.add(160, 'ml thickened cream<note-ref>, note 3');
	i.add(25, 'g corn syrup / liquid glucose<note-ref>, note 4');
i = new ingredient('Stabilised Chantilly Cream: <note-ref>(Note 5)</note-ref>');
	i.add(750, 'ml thickened cream<note-ref>, 35%+ fat, note 3');
	i.add(225, 'g mascarpone<note-ref>, 40%+ fat, note 6');
	i.add(200, 'g icing sugar<note-ref>, sifted');
	i.add(2, ' tsp vanilla bean paste / extract<note-ref>, or 2 vanilla pods, note 7');


m = new method('Choux Buns:');
	m.add('Preheat oven to 180&deg;C. Position one shelf in the top third of the oven and another in the lower third. Lightly spray 3 trays with canola oil and line with baking paper.');
	m.add('Melt butter in a medium saucepan over medium heat. When the butter is almost melted, add water.');
	m.add('Once the liquid starts simmering, add flour and salt, and vigorously stir with a wooden spoon (while still on the stove). The mixture will turn pasty then in about 10 seconds it will transform into a sticky ball of dough that comes away from the walls of the saucepan. Once this happens, remove from the stove and leave to cool for 10 minutes (no longer).');
	m.add('Add eggs one at a time, mixing vigorously with a wooden spoon after each addition, making sure each egg is incorporated before adding the next. At first, the mixture will look separated but when you keep stirring, it comes together. When finished the mixture should be a sticky, thick paste that holds its shape, not sloppy and loose.');
	m.add('Transfer mixture into a piping bag fitted with a 15 mm star tip <note-ref>(Note 8). Pipe logs 12-14 cm long, 2.5 cm wide, 1.5 cm tall, 5 cm apart from each other. Do not crowd the tray else they won’t go crispy.<note-ref> You should get around 20.');
	m.add('Bake 2 trays on the shelves for 45 minutes. At the 30 minute mark, open the oven door for 2 seconds to release steam (makes them crispier), then again at 35 minutes and 40 minutes. Remove the tray at 45 minutes.');
	m.add('Remove choux buns from the oven and allow to fully cool on the trays. If you used 3 trays, bake the 3rd tray of choux pastry per above directions.');
	m.add('Slice choux buns in half horizontally.');

m = new method('Shiy Chocolate Glaze:');
	m.add('Place chocolate in a bowl.');
	m.add('Heat cream and glucose in a small saucepan over medium heat until just below boiling. Pour mixture over chocolate, shake so the chocolate is submerged. Let stand for 1 minute.');
	m.add('Mix with a rubber spatula until smooth (do not use a whisk, it creates bubbles). Transfer into a wide, shallow bowl large enough to dip the eclairs.');

m = new method('Assebly:');
	m.add('Dip the lid of each éclair into the chocolate. Place on a tray and refrigerate for 30 minutes until the chocolate is firm to the touch.');
	m.add('Place all the Chantilly Cream ingredients in a bowl. Whip using an electric beater on medium high for 3 minutes or until stiff peaks form. Transfer into piping bag fitted with a star tip.');
	m.add('Pipe in cream using whatever pattern takes your fancy, generously thick. Place the lid on then serve!');

n = new notes();
	n.add('Eggs must be at room temperature, not fridge-cold. 55 - 60g each in the shell. If yours are much larger or smaller, crack the eggs into a jug, whisk, and measure out 200ml.');
	n.add('Use 70% cocoa baking chocolate or 70% cocoa Lindt eating chocolate. ');
	n.add('For ordinary dark chocolate chips or melts, or semi-sweet chocolate chips: use 150g chocolate chips + 125ml cream + corn syrup or glucose amount per recipe. The chocolate is only 40 - 45% cocoa so it’s softer which means you don’t need as much cream to achieve same consistency.');
	n.add('You need to use cream that is at least 35% fat, for both the glaze and whipped cream. Higher fat = richer result = ok! Lower fat is no good. If the fat % is too low, the glaze will be too runny and the cream won’t whip properly. ');
	n.add('Find glucose in the baking aisle and corn syrup in speciality shops. It makes the chocolate shiny, like éclairs at patisseries!');
	n.add('Stabilised cream has the same light mouthfeel as plain whipped cream, but it has more structure so it doesn’t squirt out as much when you bite into the éclair, and it won’t weep and collapse when stored overnight. There’s various ways to make stabilised cream. Using mascarpone is the most fitting method for eclairs, I feel. It will keep for 2 days without deflating or weeping like normal cream. Super hand for getting ahead - whip the cream the day before, dollop on cakes, Pav, mini cheesecakes and demand!');
	n.add('Mascarpone is an Italian cheese/cream that tastes like a rich cream. It has a consistency like softened cream cheese, it’s not pourable. Be sure to get a reputable brand, not an economical house brand as cheap imitations are runny (pourable) so won’t work properly as a thickener to stabilise the Chantilly Cream.');
	n.add('To scrape the seeds out of a vanilla pod, cut the pot in half lengthwise using a small sharp knife. Then scrape down the split pod using the blunt side of the knife to scrape the seeds out.');
	n.add('A star tip piping bag makes nicer shaped eclairs with little authentic ridges running down its length. However, plain round ones work just as well! Just snip the end of the piping bag (2.3cm wide).');

n.label('Make Ahead:');
	n.add('Store cooled whole choux pastry in an airtight container for 3 days. Re-crisp in a 180&deg;C oven for 5 minutes. Stabilised cream can be kept in an airtight container or piping bag for 48 hours, and it will be fluffy like freshly made! Follow recipe to assemble. Assembled éclairs will keep for 2-3 days in the fridge but the pastry softens over time. It does not stop me hoovering them down.');

n = new nutrition();
	n.serve = '1 éclair';
	n.energy.cals = 340;
	n.protein.g = 4;
	n.fat.g = 28;
	n.sfat.g = 17;
	n.chol.mg = 104;
	n.carbs.g = 20;
	n.sugar.g = 14;
	n.fibre.g = 1;
	n.Fe.mg = 0.5;
	n.Na.mg = 33;
	n.K.mg = 62;
	n.Ca.mg = 52;
	n.vitA.IU = 971;
	n.vitC.mg = 0.3;
n.show();



