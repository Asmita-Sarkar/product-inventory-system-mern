'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
	async up(queryInterface, Sequelize) {
		await queryInterface.createTable('product_categories', {
			id: {
				type: Sequelize.INTEGER,
				allowNull: false,
				autoIncrement: true,
				primaryKey: true,
			},
			productId: {
				type: Sequelize.INTEGER,
				allowNull: false,
				references: {
					model: 'products', // Make sure the table name is correct in your DB
					key: 'id',
				},
				onDelete: 'CASCADE', // Optional: If a user is deleted, their messages will be deleted
			},
			categoryId: {
				type: Sequelize.INTEGER,
				allowNull: false,
				references: {
					model: 'categories', // Make sure the table name is correct in your DB
					key: 'id',
				},
				onDelete: 'CASCADE', // Optional: If a user is deleted, their messages will be deleted
			},
			createdAt: {
				type: Sequelize.DATE,
				allowNull: false,
				defaultValue: Sequelize.NOW,
			},
			updatedAt: {
				type: Sequelize.DATE,
				allowNull: false,
				defaultValue: Sequelize.NOW,
			},
		});
	},

	async down(queryInterface) {
		await queryInterface.dropTable({
			tableName: 'product_categories',
			schema: 'public',
		});
	},
};
