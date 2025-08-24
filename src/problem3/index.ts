// Dùng type any.

// Biến lhsPriority không tồn tại.

// Điều kiện filter sai logic.

// Dùng index làm key.

// Dùng .toFixed() không đúng.

// useMemo dependency thừa.

// Lặp map không cần thiết.

// Không render children.

interface WalletBalance {
  currency: string;
  amount: number;
  blockchain: BlockchainType;
}

interface FormattedWalletBalance extends WalletBalance {
  formatted: string;
}

type BlockchainType = "Osmosis" | "Ethereum" | "Arbitrum" | "Zilliqa" | "Neo";

interface Props extends BoxProps {}

const PRIORITY_MAP: Record<BlockchainType, number> = {
  Osmosis: 100,
  Ethereum: 50,
  Arbitrum: 30,
  Zilliqa: 20,
  Neo: 20,
};

const WalletPage: React.FC<Props> = (props) => {
  const { ...rest } = props;
  const balances = useWalletBalances();
  const prices = usePrices();

  const sortedBalances = useMemo(() => {
    return balances
      .filter((balance) => {
        const priority = PRIORITY_MAP[balance.blockchain] ?? -99;
        return priority > -99 && balance.amount > 0;
      })
      .sort((lhs, rhs) => {
        const leftPriority = PRIORITY_MAP[lhs.blockchain] ?? -99;
        const rightPriority = PRIORITY_MAP[rhs.blockchain] ?? -99;
        return rightPriority - leftPriority; // sắp xếp giảm dần
      });
  }, [balances]);

  const formattedBalances: FormattedWalletBalance[] = useMemo(
    () =>
      sortedBalances.map((balance) => ({
        ...balance,
        formatted: balance.amount.toFixed(2), // giữ 2 chữ số thập phân
      })),
    [sortedBalances]
  );

  return (
    <div {...rest}>
      {formattedBalances.map((balance) => {
        const usdValue = prices[balance.currency] * balance.amount;
        return (
          <WalletRow
            key={balance.currency} // key duy nhất
            amount={balance.amount}
            usdValue={usdValue}
            formattedAmount={balance.formatted}
          />
        );
      })}
    </div>
  );
};
