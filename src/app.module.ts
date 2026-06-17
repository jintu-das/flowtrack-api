import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { BudgetModule } from './budget/budget.module';
import { CategoryModule } from './category/category.module';
import { TransactionModule } from './transaction/transaction.module';

@Module({
  imports: [BudgetModule, CategoryModule, TransactionModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
