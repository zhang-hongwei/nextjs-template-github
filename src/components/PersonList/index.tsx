import { CSSProperties } from 'react';

interface PersonData {
  name: string;
  phone: string;
  [key: string]: any;
}

interface PersonListProps {
  data: PersonData[];
  gridColumns?: string;
  showComma?: boolean;
  emptyText?: string;
  style?: CSSProperties;
}

const PersonList: React.FC<PersonListProps> = ({
  data,
  gridColumns = 'auto 1fr',
  showComma = true,
  emptyText = '--',
  style = {}
}) => {
  const defaultStyle: CSSProperties = {
    display: 'grid',
    gridTemplateColumns: gridColumns,
    alignItems: 'start',
    ...style
  };

  return (
    <>
      {data.length > 0 ? (
        <div style={defaultStyle}>
          {data.map((item: PersonData, index: number) => (
            <span key={index}>
              {`${item.name}(${item.phone})`}
              {showComma && index % 2 === 0 && index < data.length - 1 ? ', ' : ''}
            </span>
          ))}
        </div>
      ) : emptyText}
    </>
  );
};

export default PersonList;