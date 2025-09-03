'use strict';

module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.addColumn('Requests', 'trace_id', {
      type: Sequelize.UUID,
      allowNull: true,
    });
  },

  async down(queryInterface, Sequelize) {
    const transaction = await queryInterface.sequelize.transaction();
    try {
      await queryInterface.changeColumn(
        'Requests',
        'trace_id',
        {
          type: Sequelize.TEXT,
          allowNull: true,
        },
        transaction,
      );
      await queryInterface.removeColumn('Requests', 'trace_id', transaction);
      return transaction.commit();
    } catch (error) {
      await transaction.rollback();
      throw error;
    }
  },
};
