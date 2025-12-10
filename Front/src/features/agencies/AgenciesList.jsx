import GridComponent from "../../ui/CardGrid";
import Empty from "../../ui/Empty";
import Spinner from "../../ui/Spinner";
import useGetAgenciesName from "./useGetAgenciesName";
import { useEffect } from "react";

const AgenciesList = ({ searchQuery }) => {
  const { agencies, error, isLoading, isError } = useGetAgenciesName(searchQuery);

  if (isLoading) {
    return <Spinner />;
  } else if (isError) {
    return <p>{error.message}</p>;
  } else {
    //
  }

  if (!agencies.length) return <Empty resource="Agencies" />;

  return <GridComponent agencies={agencies} />;
};

export default AgenciesList;
